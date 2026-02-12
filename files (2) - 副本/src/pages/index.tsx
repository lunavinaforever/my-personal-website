'use client';

import { useState } from 'react';
import Layout from '@/components/layout/Layout';
import Link from 'next/link';
import charactersData from '@/data/characters.json';

export default function Home() {
  const [bookOpened, setBookOpened] = useState(false);
  const [showRooms, setShowRooms] = useState(false);

  const handleBookClick = () => {
    setBookOpened(true);
    // 等待动画完成后显示角色房间
    setTimeout(() => {
      setShowRooms(true);
    }, 2000);
  };

  // 找到 Luna 和 Otis（有特殊连接）
  const luna = charactersData.find(c => c.id === 'luna');
  const otis = charactersData.find(c => c.id === 'otis');

  return (
    <Layout>
      {/* 欢迎页 - 保持不变 */}
      <section className={`min-h-screen flex flex-col items-center justify-center px-6 transition-opacity duration-1000 ${showRooms ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}>
        <div className="max-w-4xl mx-auto text-center animate-fade-in">
          <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl text-earth dark:text-cream mb-8 leading-tight">
            Welcome to
            <br />
            <span className="text-terracotta dark:text-sage">My World</span>
          </h1>
          <p className="text-xl md:text-2xl text-stone dark:text-ash leading-relaxed max-w-2xl mx-auto mb-16">
            一个由六个灵魂构成的世界，每个角色代表我的不同侧面。
            <br />
            点击书本，开始探索...
          </p>

          {/* 书本 + 羽毛笔 */}
          <div 
            onClick={handleBookClick}
            className={`relative cursor-pointer transform transition-all duration-500 hover:scale-105 ${
              bookOpened ? 'animate-book-open' : ''
            }`}
            style={{ 
              perspective: '1000px',
              transformStyle: 'preserve-3d'
            }}
          >
            {/* 书本 */}
            <div className="relative w-64 h-48 mx-auto mb-8">
              <svg
                viewBox="0 0 200 150"
                className={`w-full h-full ${bookOpened ? 'animate-fade-out' : ''}`}
                style={{ filter: 'drop-shadow(0 10px 20px rgba(0,0,0,0.2))' }}
              >
                {/* 书的封面 */}
                <rect
                  x="20"
                  y="20"
                  width="160"
                  height="110"
                  fill="#8B7355"
                  stroke="#6B5D4F"
                  strokeWidth="2"
                  rx="4"
                />
                {/* 书脊 */}
                <rect
                  x="15"
                  y="20"
                  width="10"
                  height="110"
                  fill="#6B5D4F"
                />
                {/* 装饰线 */}
                <rect
                  x="30"
                  y="30"
                  width="140"
                  height="2"
                  fill="#C7856A"
                />
                <rect
                  x="30"
                  y="118"
                  width="140"
                  height="2"
                  fill="#C7856A"
                />
                {/* 书名 */}
                <text
                  x="100"
                  y="80"
                  textAnchor="middle"
                  fill="#FAF7F0"
                  fontSize="16"
                  fontFamily="serif"
                >
                  My Stories
                </text>
              </svg>

              {/* 羽毛笔 */}
              <div 
                className={`absolute top-0 right-0 transform -translate-y-4 translate-x-8 ${
                  bookOpened ? 'animate-pen-write' : ''
                }`}
              >
                <svg width="80" height="80" viewBox="0 0 80 80">
                  {/* 羽毛 */}
                  <path
                    d="M10,70 Q20,40 40,10 Q42,8 44,10 L50,25 Q48,27 46,25 L40,40 Q35,50 30,60 Q28,65 10,70 Z"
                    fill="#E8DCC4"
                    stroke="#6B5D4F"
                    strokeWidth="1"
                  />
                  {/* 笔尖 */}
                  <path
                    d="M40,10 L44,10 L42,5 Z"
                    fill="#3D3226"
                  />
                  {/* 羽毛纹理 */}
                  <line x1="30" y1="60" x2="45" y2="25" stroke="#C7856A" strokeWidth="0.5" />
                  <line x1="28" y1="55" x2="43" y2="30" stroke="#C7856A" strokeWidth="0.5" />
                  <line x1="26" y1="50" x2="41" y2="35" stroke="#C7856A" strokeWidth="0.5" />
                </svg>
              </div>
            </div>

            {!bookOpened && (
              <p className="text-sm text-stone dark:text-ash animate-pulse">
                点击书本开始
              </p>
            )}
          </div>
        </div>
      </section>

      {/* 角色房间展示区 */}
      {showRooms && (
        <section className="min-h-screen py-20 px-6 animate-fade-in">
          <div className="max-w-7xl mx-auto">
            <h2 className="section-title text-center mb-4">The Characters</h2>
            <p className="text-center text-xl text-stone dark:text-ash mb-16">
              六个角色，六种视角，一个完整的世界
            </p>

            {/* 角色卡片网格 */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
              {charactersData.map((character, index) => (
                <CharacterRoom
                  key={character.id}
                  character={character}
                  delay={index * 100}
                />
              ))}
            </div>

            {/* Luna ↔ Otis 特殊对话区 */}
            {luna && otis && (
              <div className="max-w-4xl mx-auto mt-16 animate-slide-up" style={{ animationDelay: '600ms' }}>
                <div className="card p-8 bg-gradient-to-r from-luna-bg to-otis-bg dark:from-slate dark:to-charcoal">
                  <div className="flex items-center justify-center gap-4 mb-6">
                    <div className="text-4xl">{luna.avatar}</div>
                    <div className="text-2xl">💬</div>
                    <div className="text-4xl">{otis.avatar}</div>
                  </div>
                  <h3 className="font-serif text-2xl text-center text-earth dark:text-cream mb-4">
                    Luna & Otis 的对话角
                  </h3>
                  <p className="text-center text-stone dark:text-ash italic">
                    "今天又聊了很久关于 Albus 和 Grindelwald 的故事..."
                  </p>
                  <div className="mt-6 flex justify-center gap-4">
                    <Link 
                      href="/luna" 
                      className="text-sm px-4 py-2 rounded-full transition-colors"
                      style={{ backgroundColor: luna.colors.primary, color: '#fff' }}
                    >
                      Luna 的视角
                    </Link>
                    <Link 
                      href="/otis" 
                      className="text-sm px-4 py-2 rounded-full transition-colors"
                      style={{ backgroundColor: otis.colors.primary, color: '#fff' }}
                    >
                      Otis 的视角
                    </Link>
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>
      )}
    </Layout>
  );
}

// 角色房间卡片组件
function CharacterRoom({ character, delay }: { character: any; delay: number }) {
  return (
    <Link href={`/${character.id}`}>
      <div
        className="card group cursor-pointer overflow-hidden h-full transform transition-all duration-300 hover:scale-105 animate-slide-up"
        style={{ 
          animationDelay: `${delay}ms`,
          backgroundColor: character.colors.bg 
        }}
      >
        {/* 角色头像区域 */}
        <div 
          className="p-8 flex items-center justify-center relative overflow-hidden"
          style={{ 
            background: `linear-gradient(135deg, ${character.colors.primary}20, ${character.colors.secondary}20)`,
            minHeight: '200px'
          }}
        >
          <div className="text-8xl transform group-hover:scale-110 transition-transform duration-300">
            {character.avatar}
          </div>
          {/* 装饰性背景 */}
          <div 
            className="absolute inset-0 opacity-10"
            style={{
              backgroundImage: `radial-gradient(circle, ${character.colors.accent} 1px, transparent 1px)`,
              backgroundSize: '20px 20px'
            }}
          ></div>
        </div>

        {/* 角色信息 */}
        <div className="p-6">
          <div className="flex items-center justify-between mb-3">
            <h3 
              className="font-serif text-2xl font-bold"
              style={{ color: character.colors.primary }}
            >
              {character.name}
            </h3>
            <span 
              className="text-xs px-3 py-1 rounded-full"
              style={{ 
                backgroundColor: character.colors.primary,
                color: '#fff'
              }}
            >
              {character.title}
            </span>
          </div>

          <p className="text-sm text-stone dark:text-ash mb-4 leading-relaxed">
            {character.description}
          </p>

          {/* 最近的想法 */}
          <div 
            className="p-3 rounded-lg text-sm italic"
            style={{ backgroundColor: `${character.colors.accent}30` }}
          >
            <span className="opacity-60">"</span>
            {character.recentThought}
            <span className="opacity-60">"</span>
          </div>

          {/* 兴趣标签 */}
          <div className="mt-4 flex flex-wrap gap-2">
            {character.interests.slice(0, 3).map((interest: string, i: number) => (
              <span
                key={i}
                className="text-xs px-2 py-1 rounded"
                style={{ 
                  backgroundColor: `${character.colors.secondary}40`,
                  color: character.colors.primary
                }}
              >
                {interest}
              </span>
            ))}
          </div>
        </div>
      </div>
    </Link>
  );
}
