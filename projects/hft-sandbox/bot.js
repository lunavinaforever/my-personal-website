// ============================================================
//  ⚡ 本地高频交易沙盒 · 做市机器人
//  运行：node bot.js
//  停止：Ctrl + C
//  玩法：改下面 CONFIG 里的数字，看机器人盈亏怎么变
// ============================================================

const readline = require("node:readline");

const NL = "\n";
const ESC = "\x1b";
const GREEN = ESC + "[32m";
const RED = ESC + "[31m";
const RESET = ESC + "[0m";
const HIDE_CURSOR = ESC + "[?25l";
const SHOW_CURSOR = ESC + "[?25h";

// ---------- 可调参数（想玩就改这里） ----------
const CONFIG = {
  startPrice: 100,      // 起始价格
  volatility: 0.06,     // 每一步价格波动的幅度（越大越刺激）
  meanReversion: 0.002, // 价格往 100 回拉的力度（0 = 纯随机游走）
  jumpChance: 0.003,    // 每一步发生"突然大跳"的概率（模拟黑天鹅）
  jumpSize: 1.5,        // 大跳的幅度

  halfSpread: 0.12,     // 挂单价差的一半（买价=价-0.12，卖价=价+0.12）
  quoteSize: 5,         // 每边挂多少数量

  takerChance: 0.35,    // 每一步有人来"吃单"的概率
  maxTakerSize: 4,      // 吃单方每次最多吃多少

  startCash: 10000,     // 机器人起始资金
  tickMs: 80,           // 每一步间隔（毫秒，越小越快）
  sparkWindow: 64,      // 价格小图显示多少根柱子
};

// ---------- 全局状态 ----------
let price = CONFIG.startPrice;
let cash = CONFIG.startCash;
let position = 0;        // 持仓（正数=手里有货，负数=借货做空）
let trades = 0;          // 成交笔数
let fills = [];          // 最近成交记录
let priceHistory = [];
let tick = 0;
let bid = null;
let ask = null;

const startCash = CONFIG.startCash;

function pnl() {
  return cash + position * price - startCash;
}

// ---------- 机器人：更新挂单 ----------
function updateQuotes() {
  let hs = CONFIG.halfSpread;
  // 库存管理：手里货太多就压低买价（少买）；空太多就抬高卖价
  if (position > 8) hs += 0.05;
  if (position < -8) hs += 0.05;
  bid = price - hs;
  ask = price + hs;
}

// ---------- 市场：价格随机走动 ----------
function stepPrice() {
  let move = (Math.random() - 0.5) * CONFIG.volatility;
  move += -CONFIG.meanReversion * (price - CONFIG.startPrice);
  if (Math.random() < CONFIG.jumpChance) {
    move += (Math.random() < 0.5 ? -1 : 1) * CONFIG.jumpSize;
  }
  price += move;
  if (price < 1) price = 1;
  priceHistory.push(price);
  if (priceHistory.length > CONFIG.sparkWindow) priceHistory.shift();
}

// ---------- 市场：来了一个吃单的人 ----------
function stepTaker() {
  if (Math.random() > CONFIG.takerChance) return;
  const size = 1 + Math.floor(Math.random() * CONFIG.maxTakerSize);
  const isBuy = Math.random() < 0.5;
  let fill = null;
  if (isBuy && ask !== null) {
    const qty = Math.min(size, CONFIG.quoteSize);
    cash += qty * ask;      // 收到钱
    position -= qty;        // 交出（或做空）货
    trades++;
    fill = { side: "卖", price: ask, qty: qty, pnl: pnl() };
  } else if (!isBuy && bid !== null) {
    const qty = Math.min(size, CONFIG.quoteSize);
    cash -= qty * bid;      // 付钱
    position += qty;        // 收到货
    trades++;
    fill = { side: "买", price: bid, qty: qty, pnl: pnl() };
  }
  if (fill) {
    fills.push(fill);
    if (fills.length > 6) fills.shift();
  }
}

// ---------- 画价格小图 ----------
function sparkline(values) {
  if (values.length === 0) return "";
  let min = values[0], max = values[0];
  for (let i = 0; i < values.length; i++) {
    if (values[i] < min) min = values[i];
    if (values[i] > max) max = values[i];
  }
  const range = max - min || 1;
  const blocks = "▁▂▃▄▅▆▇█";
  let out = "";
  for (let i = 0; i < values.length; i++) {
    const idx = Math.round(((values[i] - min) / range) * (blocks.length - 1));
    out += blocks[idx];
  }
  return out;
}

function money(x) {
  const v = x == null ? 0 : x;
  return v.toFixed(2);
}

// ---------- 渲染画面 ----------
function render() {
  const p = pnl();
  const color = p >= 0 ? GREEN : RED;
  const lines = [];
  lines.push("  ⚡ 本地高频交易沙盒 · 做市机器人");
  lines.push("  ─────────────────────────────────────────────");
  lines.push("  时间步 " + tick + "    成交 " + trades + " 笔");
  lines.push("");
  lines.push("  价格走势  " + sparkline(priceHistory));
  lines.push("");
  lines.push("  当前价格  " + money(price));
  lines.push("  机器人   买价(bid) " + money(bid) + "    卖价(ask) " + money(ask));
  lines.push("  价差      " + money((ask || 0) - (bid || 0)));
  lines.push("");
  lines.push("  现金  " + money(cash) + "    持仓  " + money(position));
  lines.push("  盈亏(P&L)  " + color + (p >= 0 ? "+" : "") + money(p) + RESET);
  lines.push("");
  lines.push("  最近成交：");
  if (fills.length === 0) lines.push("    （还没有）");
  for (let i = 0; i < fills.length; i++) {
    const f = fills[i];
    lines.push("    " + f.side + " " + f.qty + " @ " + money(f.price) + "  → 盈亏 " + money(f.pnl));
  }
  lines.push("");
  lines.push("  按 Ctrl+C 停止");
  return lines.join(NL);
}

// ---------- 屏幕绘制 ----------
let firstRender = true;
function draw() {
  const text = render() + NL;
  if (firstRender) {
    process.stdout.write(text);
    firstRender = false;
  } else {
    readline.cursorTo(process.stdout, 0, 0);
    readline.clearScreenDown(process.stdout);
    process.stdout.write(text);
  }
}

// ---------- 主循环 ----------
function step() {
  stepPrice();
  updateQuotes();
  stepTaker();
  tick++;
  draw();
}

// ---------- 退出时打印总结 ----------
function shutdown() {
  process.stdout.write(SHOW_CURSOR);
  const p = pnl();
  process.stdout.write(NL + NL + "  已停止。总成交 " + trades + " 笔，最终盈亏 " + (p >= 0 ? "+" : "") + money(p) + NL);
  process.exit(0);
}
process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);
process.on("exit", function () { process.stdout.write(SHOW_CURSOR); });

// ---------- 无动画快速模式（测试/看结果用） ----------
//  用法：HEADLESS=1000 node bot.js  （跑 1000 步后直接打印结果退出）
if (process.env.HEADLESS) {
  const n = parseInt(process.env.HEADLESS, 10) || 1000;
  for (let i = 0; i < n; i++) {
    stepPrice();
    updateQuotes();
    stepTaker();
    tick++;
  }
  const p = pnl();
  console.log("tick=" + tick + " trades=" + trades + " price=" + money(price) + " cash=" + money(cash) + " position=" + money(position) + " pnl=" + money(p));
  process.exit(0);
}

process.stdout.write(HIDE_CURSOR);
setInterval(step, CONFIG.tickMs);
