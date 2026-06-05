/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#C76B4A',
          hover: '#B05A3A',
          light: '#E08B6A',
          dark: '#E08B6A',
          'dark-hover': '#D47A58',
          50: '#FBF0EA',
          100: '#F0D5C8',
          200: '#E0B098',
          300: '#D08C6E',
          400: '#C76B4A',
          500: '#B05A3A',
          600: '#8A452C',
        },
        secondary: {
          DEFAULT: '#8BA888',
          hover: '#7A9778',
          light: '#A8C4A0',
          dark: '#6E8A6C',
          50: '#F2F5EF',
          100: '#D9E3D6',
          200: '#B8CBB4',
          300: '#9BB598',
          400: '#8BA888',
          500: '#7A9778',
          600: '#6E8A6C',
        },
        terracotta: {
          DEFAULT: '#C76B4A',
          light: '#E08B6A',
          dark: '#B05A3A',
        },
        olive: {
          DEFAULT: '#8BA888',
          light: '#A8C4A0',
          dark: '#6E8A6C',
        },
        stone: {
          50: '#FBF9F7',
          100: '#F7F4F0',
          200: '#EFEAE4',
          300: '#E2D8CE',
          400: '#C5B8A8',
          500: '#9E8E82',
          600: '#6B5E54',
          700: '#4A3F38',
          800: '#2C2420',
          900: '#1A1614',
        },
        cream: {
          50: '#FFFFFF',
          100: '#F7F4F0',
          200: '#EFEAE4',
          300: '#E2D8CE',
        },
        accent: {
          DEFAULT: '#D4A04A',
          light: '#E0B86A',
          dark: '#C08830',
        },
      },
      fontFamily: {
        display: ['"Cabinet Grotesk"', 'sans-serif'],
        body: ['"Plus Jakarta Sans"', 'sans-serif'],
        arabic: ['"Noto Kufi Arabic"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      borderRadius: {
        sm: '6px',
        md: '12px',
        lg: '16px',
        xl: '20px',
        '2xl': '24px',
      },
      boxShadow: {
        card: '0 1px 3px rgba(44, 36, 32, 0.06), 0 1px 2px rgba(44, 36, 32, 0.04)',
        elevated: '0 4px 16px rgba(44, 36, 32, 0.08)',
        modal: '0 20px 60px rgba(44, 36, 32, 0.15)',
      },
      animation: {
        'fade-in': 'fadeIn 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
        'slide-up': 'slideUp 0.5s cubic-bezier(0.16, 1, 0.3, 1)',
        'scale-in': 'scaleIn 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
        'fenn-wag': 'fennWag 1.5s ease-in-out infinite',
        'fenn-blink': 'fennBlink 4s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.95)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        fennWag: {
          '0%, 100%': { transform: 'rotate(-3deg)' },
          '50%': { transform: 'rotate(3deg)' },
        },
        fennBlink: {
          '0%, 90%, 100%': { transform: 'scaleY(1)' },
          '95%': { transform: 'scaleY(0.1)' },
        },
      },
    },
  },
  plugins: [],
};
