import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{ts,tsx,mdx}',
    './components/**/*.{ts,tsx}',
    './content/**/*.{md,mdx}',
    './lib/**/*.{ts,tsx}'
  ],
  theme: {
    extend: {
      colors: {
        cream: '#F4EBD0',
        paper: '#FBF8EE',
        ink: '#0A0A0A',
        'ink-2': '#1A1A1A',
        ultramarine: {
          DEFAULT: '#1929E8',
          deep: '#0A14B8'
        },
        bone: '#E8DFC4',
        rust: '#B8541C',
        ochre: '#D4A12A',
        moss: '#4A5C2E'
      },
      fontFamily: {
        // Wired up via next/font in app/layout.tsx; CSS variables fall through here.
        serif: ['var(--font-instrument-serif)', 'Georgia', 'serif'],
        body: ['var(--font-source-serif)', 'Georgia', 'serif'],
        mono: ['var(--font-jetbrains-mono)', 'ui-monospace', 'monospace'],
        pixel: ['var(--font-vt323)', 'ui-monospace', 'monospace']
      },
      fontSize: {
        // Per brief §4.2 type scale
        'hero-sm': ['6rem', { lineHeight: '0.95', letterSpacing: '-0.02em' }],
        'hero-md': ['7.5rem', { lineHeight: '0.95', letterSpacing: '-0.02em' }],
        'hero-lg': ['9rem', { lineHeight: '0.95', letterSpacing: '-0.02em' }],
        h1: ['4rem', { lineHeight: '1.05', letterSpacing: '-0.02em' }],
        h2: ['2.75rem', { lineHeight: '1.1', letterSpacing: '-0.01em' }],
        h3: ['1.75rem', { lineHeight: '1.2' }],
        body: ['1.125rem', { lineHeight: '1.6' }],
        ui: ['0.8125rem', { letterSpacing: '0.06em' }],
        'pixel-sm': ['1.5rem', { lineHeight: '1' }],
        'pixel-md': ['2.5rem', { lineHeight: '1' }],
        'pixel-lg': ['4rem', { lineHeight: '1' }]
      },
      borderRadius: {
        // Hard edges except pills
        none: '0',
        pill: '999px'
      },
      letterSpacing: {
        ui: '0.06em',
        'ui-tight': '0.04em',
        'ui-wide': '0.08em'
      },
      animation: {
        'pulse-soft': 'pulseSoft 2s ease-in-out infinite',
        'scanline-drift': 'scanlineDrift 8s linear infinite'
      },
      keyframes: {
        pulseSoft: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.6' }
        },
        scanlineDrift: {
          '0%': { backgroundPosition: '0 0' },
          '100%': { backgroundPosition: '0 4px' }
        }
      }
    }
  },
  plugins: [require('@tailwindcss/typography')]
};

export default config;
