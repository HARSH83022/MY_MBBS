import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: ['class'],
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    container: {
      center: true,
      padding: '1.5rem',
      screens: {
        '2xl': '1320px',
      },
    },
    extend: {
      colors: {
        ground: '#FFFFFF',
        tint: {
          subtle: '#F4F7FD',
          surface: '#EDF3FC',
          hover: '#E5EEFB',
        },
        primary: {
          DEFAULT: '#0242BA',
          hover: '#023494',
          subtle: '#EBF1FC',
          light: '#3B75E6',
        },
        navy: {
          DEFAULT: '#0B1F4D',
          heading: '#0B1F4D',
          muted: '#3A4D74',
          card: '#081636',
        },
        signal: {
          DEFAULT: 'var(--signal, #0242BA)',
          hover: 'var(--signal-hover, #023494)',
          foreground: '#FFFFFF',
          subtle: 'rgba(2, 66, 186, 0.12)',
        },
        hairline: '#DCE5F5',
        'hairline-dark': '#1C3160',
        warning: {
          DEFAULT: '#D97706',
          bg: '#FEF3C7',
          text: '#92400E',
          border: '#FCD34D',
        },
        success: {
          DEFAULT: '#059669',
          bg: '#ECFDF5',
          text: '#065F46',
        },
      },
      borderRadius: {
        '3xl': '24px',
        '4xl': '32px',
        '5xl': '40px',
      },
      fontFamily: {
        serif: ['var(--font-serif)', 'Instrument Serif', 'Fraunces', 'Georgia', 'serif'],
        sans: ['var(--font-sans)', 'Inter', 'Manrope', 'system-ui', 'sans-serif'],
        hindi: ['var(--font-hindi)', 'Noto Sans Devanagari', 'sans-serif'],
      },
      boxShadow: {
        'soft-sm': '0 2px 8px -2px rgba(11, 31, 77, 0.05)',
        'soft-md': '0 8px 24px -4px rgba(11, 31, 77, 0.08)',
        'soft-lg': '0 16px 40px -8px rgba(11, 31, 77, 0.12)',
        'soft-xl': '0 24px 60px -12px rgba(11, 31, 77, 0.15)',
        'inner-glow': 'inset 0 1px 1px 0 rgba(255, 255, 255, 0.8)',
        'signal-glow': '0 4px 20px rgba(2, 66, 186, 0.35)',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-6px)' },
        },
        pulseSlow: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.4' },
        },
      },
      animation: {
        float: 'float 4s ease-in-out infinite',
        'pulse-slow': 'pulseSlow 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
    },
  },
  plugins: [],
};

export default config;
