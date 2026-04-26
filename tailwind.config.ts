import type { Config } from 'tailwindcss'
import animate from 'tailwindcss-animate'
import typography from '@tailwindcss/typography'

const config: Config = {
  darkMode: ['class'],
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Brand palette - editorial, premium, feminine
        brand: {
          // ── Paleta oficial Petit Crochet ──────────────────────────
          navy:     '#090044',  /* azul escuro — cor primária, títulos, botões */
          beige:    '#EBD7B4',  /* bege — fundos secundários, bordas, detalhes */
          offwhite: '#FAF9F6',  /* off-white — fundo principal do site */

          // ── Derivados da paleta (só tons do mesmo universo) ────────
          // Família beige / off-white (do mais claro ao mais escuro)
          cream:    '#FAF9F6',  /* = offwhite */
          ivory:    '#FAF9F6',  /* = offwhite */
          blush:    '#F5EDE0',  /* bege muito claro — backgrounds suaves */
          sand:     '#EBD7B4',  /* = beige */
          linen:    '#D9C49E',  /* bege médio — bordas, divisores */
          nude:     '#CAB48A',  /* bege escuro — hovers, acentos suaves */
          taupe:    '#917B65',  /* marrom-bege — texto muted / labels */
          mocha:    '#5C4030',  /* marrom quente — texto de acento */
          espresso: '#3A2015',  /* marrom muito escuro */

          // Família navy (do mais escuro ao mais claro)
          midnight: '#090044',  /* = navy */
          dusk:     '#1A0070',  /* navy levemente mais claro — hover states */

          // Neutros quentes derivados
          stone:    '#756860',  /* pedra quente — texto neutro */
          rose:     '#EBD7B4',  /* → remapeado para beige */
          sage:     '#EBD7B4',  /* → remapeado para beige (era verde fora da paleta) */
        },
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        card: {
          DEFAULT: 'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))',
        },
        popover: {
          DEFAULT: 'hsl(var(--popover))',
          foreground: 'hsl(var(--popover-foreground))',
        },
        primary: {
          DEFAULT: 'hsl(var(--primary))',
          foreground: 'hsl(var(--primary-foreground))',
        },
        secondary: {
          DEFAULT: 'hsl(var(--secondary))',
          foreground: 'hsl(var(--secondary-foreground))',
        },
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))',
        },
        accent: {
          DEFAULT: 'hsl(var(--accent))',
          foreground: 'hsl(var(--accent-foreground))',
        },
        destructive: {
          DEFAULT: 'hsl(var(--destructive))',
          foreground: 'hsl(var(--destructive-foreground))',
        },
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        chart: {
          '1': 'hsl(var(--chart-1))',
          '2': 'hsl(var(--chart-2))',
          '3': 'hsl(var(--chart-3))',
          '4': 'hsl(var(--chart-4))',
          '5': 'hsl(var(--chart-5))',
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        serif: ['var(--font-playfair)', 'Georgia', 'serif'],
        display: ['var(--font-cormorant)', 'Georgia', 'serif'],
      },
      fontSize: {
        'display-2xl': ['4.5rem', { lineHeight: '1.1', letterSpacing: '-0.02em' }],
        'display-xl': ['3.75rem', { lineHeight: '1.1', letterSpacing: '-0.02em' }],
        'display-lg': ['3rem', { lineHeight: '1.15', letterSpacing: '-0.02em' }],
        'display-md': ['2.25rem', { lineHeight: '1.2', letterSpacing: '-0.02em' }],
        'display-sm': ['1.875rem', { lineHeight: '1.25', letterSpacing: '-0.01em' }],
        'display-xs': ['1.5rem', { lineHeight: '1.3', letterSpacing: '-0.01em' }],
      },
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
        '26': '6.5rem',
        '30': '7.5rem',
        '34': '8.5rem',
        '38': '9.5rem',
        '42': '10.5rem',
        '46': '11.5rem',
        '50': '12.5rem',
        '54': '13.5rem',
        '58': '14.5rem',
        '62': '15.5rem',
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
      },
      animation: {
        'fade-in': 'fade-in 0.6s ease-out',
        'fade-up': 'fade-up 0.6s ease-out',
        'fade-down': 'fade-down 0.6s ease-out',
        'slide-in-left': 'slide-in-left 0.6s ease-out',
        'slide-in-right': 'slide-in-right 0.6s ease-out',
        shimmer: 'shimmer 2s linear infinite',
        'accordion-down': 'accordion-down 0.2s ease-out',
        'accordion-up': 'accordion-up 0.2s ease-out',
      },
      keyframes: {
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-down': {
          '0%': { opacity: '0', transform: 'translateY(-20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'slide-in-left': {
          '0%': { opacity: '0', transform: 'translateX(-20px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        'slide-in-right': {
          '0%': { opacity: '0', transform: 'translateX(20px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        'accordion-down': {
          from: { height: '0' },
          to: { height: 'var(--radix-accordion-content-height)' },
        },
        'accordion-up': {
          from: { height: 'var(--radix-accordion-content-height)' },
          to: { height: '0' },
        },
      },
      backgroundImage: {
        'gradient-brand': 'linear-gradient(135deg, #FAF9F6 0%, #EBD7B4 100%)',
        'gradient-dark':  'linear-gradient(135deg, #090044 0%, #1A0070 100%)',
        'gradient-warm':  'linear-gradient(135deg, #F5EDE0 0%, #D9C49E 100%)',
        shimmer:
          'linear-gradient(90deg, transparent 0%, rgba(235,215,180,0.35) 50%, transparent 100%)',
      },
      transitionTimingFunction: {
        'in-expo': 'cubic-bezier(0.95, 0.05, 0.795, 0.035)',
        'out-expo': 'cubic-bezier(0.19, 1, 0.22, 1)',
        'in-out-expo': 'cubic-bezier(0.87, 0, 0.13, 1)',
        brand: 'cubic-bezier(0.25, 0.1, 0.25, 1)',
      },
      boxShadow: {
        'brand-sm': '0 1px 3px 0 rgba(9, 0, 68, 0.08)',
        brand:      '0 4px 16px 0 rgba(9, 0, 68, 0.10)',
        'brand-lg': '0 10px 40px 0 rgba(9, 0, 68, 0.12)',
        'brand-xl': '0 20px 60px 0 rgba(9, 0, 68, 0.14)',
        inset:      'inset 0 2px 4px 0 rgba(9, 0, 68, 0.06)',
      },
    },
  },
  plugins: [animate, typography],
}

export default config
