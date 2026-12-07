import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        pitambara: {
          50: '#fffbeb',
          100: '#fef3c7',
          200: '#fde68a',
          300: '#fcd34d',
          400: '#fbbf24',
          500: '#f59e0b',
          600: '#d97706',
          700: '#b45309',
          800: '#92400e',
          900: '#78350f',
          gold: '#E5A910',
          deepGold: '#D4900A',
          lightGold: '#FFD700',
        },
        temple: {
          red: '#88131B',
          deepRed: '#6B0F15',
          sindoor: '#B91C1C',
          maroon: '#2B0709',
          darkBg: '#120304',
          sanctum: '#1A0607',
          cream: '#FDFBF7',
          sandalwood: '#F5ECE0',
          borderGold: '#D4AF37',
        },
      },
      fontFamily: {
        serif: ['var(--font-cinzel)', 'Georgia', 'serif'],
        devanagari: ['var(--font-noto-serif-devanagari)', 'serif'],
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'divine-sm': '0 0 15px rgba(229, 169, 16, 0.25)',
        'divine-md': '0 0 30px rgba(229, 169, 16, 0.35)',
        'divine-lg': '0 0 50px rgba(229, 169, 16, 0.5)',
        'sanctum': '0 10px 40px -10px rgba(0, 0, 0, 0.8), 0 0 20px rgba(136, 19, 27, 0.3)',
      },
      animation: {
        'float-slow': 'float 6s ease-in-out infinite',
        'pulse-subtle': 'pulseSubtle 3s ease-in-out infinite',
        'diya-flicker': 'diyaFlicker 2.5s infinite alternate',
        'spin-slow': 'spin 30s linear infinite',
        'shimmer': 'shimmer 2.5s infinite',
        'bell-swing': 'bellSwing 1.5s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        pulseSubtle: {
          '0%, 100%': { opacity: '1', transform: 'scale(1)' },
          '50%': { opacity: '0.85', transform: 'scale(1.02)' },
        },
        diyaFlicker: {
          '0%': { transform: 'scale(1)', filter: 'drop-shadow(0 0 8px rgba(245, 158, 11, 0.8))' },
          '25%': { transform: 'scale(1.04) rotate(0.5deg)', filter: 'drop-shadow(0 0 14px rgba(245, 158, 11, 0.95))' },
          '50%': { transform: 'scale(0.97)', filter: 'drop-shadow(0 0 10px rgba(245, 158, 11, 0.75))' },
          '75%': { transform: 'scale(1.03) rotate(-0.5deg)', filter: 'drop-shadow(0 0 16px rgba(251, 191, 36, 1))' },
          '100%': { transform: 'scale(1)', filter: 'drop-shadow(0 0 8px rgba(245, 158, 11, 0.8))' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        bellSwing: {
          '0%, 100%': { transform: 'rotate(0deg)' },
          '20%': { transform: 'rotate(12deg)' },
          '40%': { transform: 'rotate(-10deg)' },
          '60%': { transform: 'rotate(6deg)' },
          '80%': { transform: 'rotate(-4deg)' },
        },
      },
    },
  },
  plugins: [],
};

export default config;
