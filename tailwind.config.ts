import type { Config } from 'tailwindcss'

/**
 * Fennel & Love — design tokens.
 *
 * Encodes Refactoring UI methodology (Wathan/Schoger) as a light-theme system:
 *   - Restrained earthy palette, ONE bold accent (fennel green) + one warm pop (love coral)
 *   - Deliberate type scale — few sizes, large jumps, heavy on hierarchy
 *   - Generous spacing/whitespace; fewer borders, more background + shadow contrast
 *   - 2-3 shades per color so layered surfaces read clearly
 *
 * Brand: fennel (botanical green) + love (warm coral) + Lisp (mono) + Löve2D (playful 2D).
 */
export default {
  content: [
    './components/**/*.{vue,ts}',
    './pages/**/*.vue',
    './app.vue',
  ],

  theme: {
    extend: {
      colors: {
        // --- Surfaces (warm neutral ramp) ---
        cream: {
          50: '#FDFCFA',
          100: '#F8F6F1',
          200: '#F0EDE6',
          300: '#E6E1D6',
        },
        // --- Ink (text) ---
        ink: {
          DEFAULT: '#2B2A27',
          soft: '#5C5A54',
          faint: '#8A877E',
          line: '#D6D1C5',
        },
        // --- Fennel: primary botanical green ---
        fennel: {
          DEFAULT: '#4C7A4F', // 500 — primary accent
          50: '#F2F7F2',
          100: '#DCEADC',
          200: '#B8D4B8',
          300: '#8BB88B',
          400: '#659B65',
          500: '#4C7A4F',
          600: '#3C6140',
          700: '#2F4C32',
          800: '#243B26',
        },
        // --- Love: warm coral pop (CTAs, highlights) ---
        love: {
          DEFAULT: '#D86C56',
          50: '#FCF3F0',
          100: '#F8E0DA',
          200: '#EFB9AD',
          300: '#E3917E',
          400: '#D86C56',
          500: '#C7523C',
          600: '#A64230',
        },
        // --- Game-type accent palette (branch taxonomy) ---
        branch: {
          puzzle: '#7C6DAF',
          arcade: '#3B82C4',
          tactics: '#D98C3F',
          narrative: '#4C7A4F',
          sandbox: '#C7523C',
        },
      },

      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },

      // Refactoring UI: a tight type scale with big jumps for hierarchy.
      fontSize: {
        display: ['3.5rem', { lineHeight: '1.05', letterSpacing: '-0.025em', fontWeight: '800' }],
        h1: ['2.5rem', { lineHeight: '1.1', letterSpacing: '-0.02em', fontWeight: '700' }],
        h2: ['1.75rem', { lineHeight: '1.2', letterSpacing: '-0.015em', fontWeight: '700' }],
        h3: ['1.25rem', { lineHeight: '1.3', letterSpacing: '-0.01em', fontWeight: '600' }],
        lead: ['1.25rem', { lineHeight: '1.6', fontWeight: '400' }],
        body: ['1rem', { lineHeight: '1.65', fontWeight: '400' }],
        small: ['0.875rem', { lineHeight: '1.5', fontWeight: '400' }],
        micro: ['0.75rem', { lineHeight: '1.4', letterSpacing: '0.02em', fontWeight: '500' }],
      },

      spacing: {
        4.5: '1.125rem',
        7.5: '1.875rem',
        18: '4.5rem',
      },

      borderRadius: {
        'xl': '0.875rem',
        '2xl': '1.25rem',
        '3xl': '1.75rem',
      },

      boxShadow: {
        // Offset shadows (Refactoring UI) — soft, single-direction.
        'card': '0 1px 2px rgba(43,42,39,0.04), 0 4px 12px rgba(43,42,39,0.06)',
        'card-hover': '0 2px 4px rgba(43,42,39,0.05), 0 12px 28px rgba(43,42,39,0.10)',
        'pop': '0 8px 30px rgba(43,42,39,0.12)',
        'focus': '0 0 0 3px rgba(76,122,79,0.35)',
      },

      maxWidth: {
        prose: '68ch',
      },

      transitionTimingFunction: {
        soft: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
} satisfies Config
