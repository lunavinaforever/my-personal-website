/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // 原有颜色
        cream: '#FAF7F0',
        sand: '#E8DCC4',
        earth: '#3D3226',
        stone: '#6B5D4F',
        terracotta: '#C7856A',
        sage: '#9CAF88',
        sky: '#A8C5D1',
        charcoal: '#0F0E0C',
        slate: '#2A2822',
        ash: '#B8AFA0',
        
        // 角色颜色
        // Cece - 哲学（深紫灰）
        'cece-primary': '#6B5B95',
        'cece-secondary': '#8B8589',
        'cece-accent': '#C8B8DB',
        'cece-bg': '#F5F3F7',
        
        // Luna - 文学（柔粉/书页黄）
        'luna-primary': '#FFB6C1',
        'luna-secondary': '#F4E4C1',
        'luna-accent': '#E6A8D7',
        'luna-bg': '#FFF5F7',
        
        // Baeryen - 英雄（热血红/金）
        'baeryen-primary': '#DC143C',
        'baeryen-secondary': '#DAA520',
        'baeryen-accent': '#FF6347',
        'baeryen-bg': '#FFF0F0',
        
        // Otis - 情感（深蓝灰）
        'otis-primary': '#4A5568',
        'otis-secondary': '#718096',
        'otis-accent': '#2C5282',
        'otis-bg': '#F7FAFC',
        
        // Yoyo - 活力（橙/绿）
        'yoyo-primary': '#FF8C42',
        'yoyo-secondary': '#6BCF7F',
        'yoyo-accent': '#FFD93D',
        'yoyo-bg': '#FFFBF0',
        
        // Ray - 真实（陶土色）
        'ray-primary': '#C7856A',
        'ray-secondary': '#9CAF88',
        'ray-accent': '#E8DCC4',
        'ray-bg': '#FAF7F0',
      },
      fontFamily: {
        serif: ['Crimson Pro', 'Georgia', 'serif'],
        sans: ['Source Sans 3', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.8s ease-in-out',
        'slide-up': 'slideUp 0.6s ease-out',
        'scale-in': 'scaleIn 0.5s ease-out',
        'book-open': 'bookOpen 1s ease-out forwards',
        'pen-write': 'penWrite 1.5s ease-in-out forwards',
        'fade-out': 'fadeOut 0.8s ease-out forwards',
      },
      keyframes: {
        bookOpen: {
          '0%': { transform: 'rotateY(0deg)', opacity: '1' },
          '100%': { transform: 'rotateY(-30deg)', opacity: '0.8' },
        },
        penWrite: {
          '0%': { transform: 'translateX(0) translateY(0)', opacity: '1' },
          '50%': { transform: 'translateX(100px) translateY(-10px)', opacity: '1' },
          '100%': { transform: 'translateX(200px) translateY(-20px)', opacity: '0' },
        },
        fadeOut: {
          '0%': { opacity: '1' },
          '100%': { opacity: '0', display: 'none' },
        },
      },
      typography: (theme) => ({
        DEFAULT: {
          css: {
            color: theme('colors.stone'),
            a: {
              color: theme('colors.terracotta'),
              '&:hover': {
                color: theme('colors.earth'),
              },
            },
            h1: {
              color: theme('colors.earth'),
            },
            h2: {
              color: theme('colors.earth'),
            },
            h3: {
              color: theme('colors.earth'),
            },
          },
        },
      }),
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
  ],
}
