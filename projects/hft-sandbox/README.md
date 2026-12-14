# Market-making sandbox

A Node.js terminal simulation of two-sided quoting on a synthetic market. Each fill updates cash and inventory. Mark-to-market P&L includes the current value of the open position.

Run `node bot.js` for the live terminal display or `HEADLESS=1000 node bot.js` for a 1,000-tick simulation. The simulation uses randomized order flow independent of the quoted spread.
