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
          subtle: '#F1F5FF',
          surface: '#EAF9F8',
          hover: '#DCE8F7',
        },
        primary: {
          DEFAULT: '#263F96',
          hover: '#172B5C',
          subtle: '#E9EEFF',
          light: '#16A6B2',
        },
        navy: {
          DEFAULT: '#172B5C',
          heading: '#172B5C',
          muted: '#526480',
          card: '#10223F',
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
        serif: ['var(--font-serif)', 'Plus Jakarta Sans', 'system-ui', '-apple-system', 'sans-serif'],
        sans: ['var(--font-sans)', 'Plus Jakarta Sans', 'system-ui', '-apple-system', 'sans-serif'],
        hindi: ['var(--font-hindi)', 'Noto Sans Devanagari', 'sans-serif'],
      },
      fontWeight: {
        normal: '400',
        medium: '460',
        semibold: '520',
        bold: '580',
        extrabold: '650',
      },
      fontSize: {
        hero: ['clamp(2.5rem, 5.5vw, 4.5rem)', { lineHeight: '1.08', letterSpacing: '-0.025em' }],
        'page-title': ['clamp(2rem, 4vw, 3.25rem)', { lineHeight: '1.1', letterSpacing: '-0.025em' }],
        'section-title': ['clamp(1.875rem, 3.5vw, 3rem)', { lineHeight: '1.12', letterSpacing: '-0.02em' }],
        'card-title': ['clamp(1.25rem, 2vw, 1.75rem)', { lineHeight: '1.2' }],
        body: ['1rem', { lineHeight: '1.65' }],
        'body-sm': ['0.875rem', { lineHeight: '1.55' }],
        caption: ['0.75rem', { lineHeight: '1.45' }],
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
