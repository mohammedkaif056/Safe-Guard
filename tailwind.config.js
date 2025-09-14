/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        border: "var(--color-border)", // gray-200
        input: "var(--color-input)", // white
        ring: "var(--color-ring)", // blue-800
        background: "var(--color-background)", // gray-50
        foreground: "var(--color-foreground)", // gray-800
        primary: {
          DEFAULT: "var(--color-primary)", // blue-800
          foreground: "var(--color-primary-foreground)", // white
        },
        secondary: {
          DEFAULT: "var(--color-secondary)", // emerald-600
          foreground: "var(--color-secondary-foreground)", // white
        },
        destructive: {
          DEFAULT: "var(--color-destructive)", // red-500
          foreground: "var(--color-destructive-foreground)", // white
        },
        muted: {
          DEFAULT: "var(--color-muted)", // slate-100
          foreground: "var(--color-muted-foreground)", // gray-500
        },
        accent: {
          DEFAULT: "var(--color-accent)", // orange-600
          foreground: "var(--color-accent-foreground)", // white
        },
        popover: {
          DEFAULT: "var(--color-popover)", // white
          foreground: "var(--color-popover-foreground)", // gray-800
        },
        card: {
          DEFAULT: "var(--color-card)", // slate-100
          foreground: "var(--color-card-foreground)", // gray-800
        },
        success: {
          DEFAULT: "var(--color-success)", // emerald-500
          foreground: "var(--color-success-foreground)", // white
        },
        warning: {
          DEFAULT: "var(--color-warning)", // amber-500
          foreground: "var(--color-warning-foreground)", // white
        },
        error: {
          DEFAULT: "var(--color-error)", // red-500
          foreground: "var(--color-error-foreground)", // white
        },
        innovation: {
          DEFAULT: "var(--color-innovation)", // indigo-500
          foreground: "var(--color-innovation-foreground)", // white
        },
        trust: {
          DEFAULT: "var(--color-trust)", // indigo-500
          foreground: "var(--color-trust-foreground)", // white
        },
        action: {
          DEFAULT: "var(--color-action)", // red-600
          foreground: "var(--color-action-foreground)", // white
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      fontSize: {
        'hero': ['clamp(2rem, 5vw, 3.5rem)', { lineHeight: '1.1' }],
        'section': ['clamp(1.5rem, 3vw, 2.25rem)', { lineHeight: '1.2' }],
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '128': '32rem',
      },
      animation: {
        'breathe': 'breathe 3s ease-in-out infinite',
        'pulse-subtle': 'pulse-subtle 2s infinite',
        'float': 'float 6s ease-in-out infinite',
        'success-flash': 'success-flash 0.6s ease-out',
      },
      keyframes: {
        breathe: {
          '0%, 100%': {
            transform: 'scale(1)',
            boxShadow: '0 0 20px rgba(5, 150, 105, 0.3)',
          },
          '50%': {
            transform: 'scale(1.05)',
            boxShadow: '0 0 40px rgba(5, 150, 105, 0.6)',
          },
        },
        'pulse-subtle': {
          '0%, 100%': {
            boxShadow: '0 0 0 0 rgba(30, 64, 175, 0.4)',
          },
          '50%': {
            boxShadow: '0 0 0 8px rgba(30, 64, 175, 0)',
          },
        },
        float: {
          '0%, 100%': {
            transform: 'translateY(0px)',
          },
          '50%': {
            transform: 'translateY(-10px)',
          },
        },
        'success-flash': {
          '0%': {
            transform: 'scale(1)',
            backgroundColor: 'transparent',
          },
          '50%': {
            transform: 'scale(1.02)',
            backgroundColor: 'rgba(16, 185, 129, 0.1)',
          },
          '100%': {
            transform: 'scale(1)',
            backgroundColor: 'transparent',
          },
        },
      },
      backdropBlur: {
        xs: '2px',
      },
      boxShadow: {
        'government': '0 1px 3px rgba(0, 0, 0, 0.1)',
        'elevated': '0 4px 6px rgba(0, 0, 0, 0.1)',
        'modal': '0 10px 25px rgba(0, 0, 0, 0.15)',
      },
      transitionTimingFunction: {
        'government': 'cubic-bezier(0.4, 0, 0.2, 1)',
      },
      zIndex: {
        '60': '60',
        '70': '70',
        '80': '80',
        '90': '90',
        '100': '100',
      },
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
    require('@tailwindcss/forms'),
    require('tailwindcss-animate'),
  ],
}