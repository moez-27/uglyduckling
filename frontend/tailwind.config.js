/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["class"],
  content: ["./src/**/*.{js,jsx,ts,tsx}", "./public/index.html"],
  theme: {
    extend: {
      colors: {
        // Shadcn defaults (kept for component compatibility)
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        card: { DEFAULT: 'hsl(var(--card))', foreground: 'hsl(var(--card-foreground))' },
        popover: { DEFAULT: 'hsl(var(--popover))', foreground: 'hsl(var(--popover-foreground))' },
        primary: { DEFAULT: 'hsl(var(--primary))', foreground: 'hsl(var(--primary-foreground))' },
        secondary: { DEFAULT: 'hsl(var(--secondary))', foreground: 'hsl(var(--secondary-foreground))' },
        muted: { DEFAULT: 'hsl(var(--muted))', foreground: 'hsl(var(--muted-foreground))' },
        accent: { DEFAULT: 'hsl(var(--accent))', foreground: 'hsl(var(--accent-foreground))' },
        destructive: { DEFAULT: 'hsl(var(--destructive))', foreground: 'hsl(var(--destructive-foreground))' },
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        // Ugly Duckling Growth brand palette
        ink: '#1A1714',
        forest: '#143F31',
        emerald: '#1F6F54',
        bone: '#F7F3EC',
        paper: '#FDFCFA',
        'swan-gold': '#C9A24B',
        'gold-deep': '#A8822F',
        stone: '#6B6258',
        sand: '#E4DCCD',
        success: '#3FA776',
      },
      fontFamily: {
        display: ['Fraunces', 'ui-serif', 'Georgia', 'serif'],
        sans: ['Inter', 'ui-sans-serif', 'system-ui', '-apple-system', 'sans-serif'],
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
      },
      maxWidth: {
        prose: '68ch',
      },
      keyframes: {
        'accordion-down': { from: { height: '0' }, to: { height: 'var(--radix-accordion-content-height)' } },
        'accordion-up': { from: { height: 'var(--radix-accordion-content-height)' }, to: { height: '0' } },
        'fade-up': { '0%': { opacity: '0', transform: 'translateY(24px)' }, '100%': { opacity: '1', transform: 'translateY(0)' } },
        ripple: { '0%': { transform: 'scale(0.4)', opacity: '0.6' }, '100%': { transform: 'scale(2.4)', opacity: '0' } },
        'soft-pulse': { '0%,100%': { boxShadow: '0 0 0 0 rgba(201,162,75,0.45)' }, '50%': { boxShadow: '0 0 0 14px rgba(201,162,75,0)' } },
      },
      animation: {
        'accordion-down': 'accordion-down 0.25s ease-out',
        'accordion-up': 'accordion-up 0.25s ease-out',
        'fade-up': 'fade-up 0.7s cubic-bezier(0.22,1,0.36,1) both',
        ripple: 'ripple 2.4s ease-out infinite',
        'soft-pulse': 'soft-pulse 2.6s ease-out infinite',
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
};
