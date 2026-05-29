import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: ["./pages/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./app/**/*.{ts,tsx}", "./src/**/*.{ts,tsx}"],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "1.5rem",
      screens: {
        "2xl": "900px",
      },
    },
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'ui-sans-serif', 'system-ui', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'Roboto', '"Helvetica Neue"', 'Arial', 'sans-serif'],
        mono: ['"Space Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'Monaco', 'Consolas', 'monospace'],
      },
      fontSize: {
        caption: ['13px', { lineHeight: '1.4' }],
        body: ['16px', { lineHeight: '1.6' }],
        subheading: ['18px', { lineHeight: '1.35' }],
        heading: ['24px', { lineHeight: '1.25' }],
        display: ['36px', { lineHeight: '1.2' }],
        // Editorial scale (compact, dense — for legends/meta).
        // Mobile-friendly: bumped 1px so even smallest text stays ≥12px on phones.
        // Line-height 1.5 → legível sem ocupar espaço excessivo.
        'caption-xs': ['12px', { lineHeight: '1.5', letterSpacing: '0.02em' }],
        'body-sm':    ['13px', { lineHeight: '1.55' }],
        'body-xs':    ['14px', { lineHeight: '1.55' }],
      },
      spacing: {
        // Numeric spacing tokens for precision layouts
        '5px':  '5px',
        '6px':  '6px',
        '10px': '10px',
        '15px': '15px',
        '16px': '16px',
        '20px': '20px',
        '24px': '24px',
        '25px': '25px',
        '30px': '30px',
        '32px': '32px',
        '44px': '44px',
        '50px': '50px',
        '54px': '54px',
        '55px': '55px',
        '60px': '60px',
        '123px': '123px',
        'section': 'var(--section-gap)',
        'card':    'var(--card-padding)',
        'element': 'var(--element-gap)',
      },
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        surface: "hsl(var(--surface))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          dark: "hsl(var(--primary-dark))",
          foreground: "hsl(var(--primary-foreground))",
        },
        "brand-orange": {
          DEFAULT: "hsl(var(--brand-orange))",
          foreground: "hsl(var(--brand-orange-foreground))",
        },
        navy: "hsl(var(--navy))",
        graphite: "hsl(var(--graphite))",
        cta: {
          DEFAULT: "hsl(var(--cta))",
          foreground: "hsl(var(--cta-foreground))",
          hover: "hsl(var(--cta-hover))",
        },
        dark: {
          DEFAULT: "hsl(var(--dark))",
          foreground: "hsl(var(--dark-foreground))",
        },
        success: {
          DEFAULT: "hsl(var(--success))",
          foreground: "hsl(var(--success-foreground))",
        },
        warning: {
          DEFAULT: "hsl(var(--warning))",
          foreground: "hsl(var(--warning-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
          status: "hsl(var(--muted-status))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        sidebar: {
          DEFAULT: "hsl(var(--sidebar-background))",
          foreground: "hsl(var(--sidebar-foreground))",
          primary: "hsl(var(--sidebar-primary))",
          "primary-foreground": "hsl(var(--sidebar-primary-foreground))",
          accent: "hsl(var(--sidebar-accent))",
          "accent-foreground": "hsl(var(--sidebar-accent-foreground))",
          border: "hsl(var(--sidebar-border))",
          ring: "hsl(var(--sidebar-ring))",
        },
      },
      borderRadius: {
        lg: "18px",   // cards
        md: "6px",    // buttons / inputs
        sm: "3px",    // icons
        xl: "12.8px", // hero label
      },
      boxShadow: {
        things: '0 2px 8px 0 rgba(0, 0, 0, 0.10), 0 0 2px 0 rgba(0, 0, 0, 0.10)',
        soft: '0 2px 8px 0 rgba(0, 0, 0, 0.08)',
        medium: '0 2px 8px 0 rgba(0, 0, 0, 0.10)',
        large: '0 10px 30px -10px rgba(0, 0, 0, 0.18), 0 4px 12px -4px rgba(0, 0, 0, 0.10)',
        lift: '0 12px 28px -12px rgba(31, 42, 68, 0.22), 0 4px 10px -4px rgba(31, 42, 68, 0.12)',
        'glow-orange': '0 8px 24px -6px hsl(var(--brand-orange) / 0.45), 0 0 0 1px hsl(var(--brand-orange) / 0.15)',
        'glow-orange-lg': '0 16px 40px -10px hsl(var(--brand-orange) / 0.55), 0 0 0 1px hsl(var(--brand-orange) / 0.20)',
      },
      backgroundImage: {
        'gradient-brand': 'linear-gradient(135deg, hsl(var(--brand-orange)) 0%, hsl(var(--cta-hover)) 100%)',
        'gradient-hero': 'linear-gradient(160deg, hsl(220 45% 18%) 0%, hsl(217 55% 28%) 55%, hsl(210 40% 55%) 100%)',
        'gradient-text-brand': 'linear-gradient(135deg, hsl(var(--brand-orange)) 0%, hsl(var(--cta-hover)) 100%)',
      },
      keyframes: {
        "accordion-down": { from: { height: "0" }, to: { height: "var(--radix-accordion-content-height)" } },
        "accordion-up":   { from: { height: "var(--radix-accordion-content-height)" }, to: { height: "0" } },
        "fade-up":        { from: { opacity: "0", transform: "translateY(12px)" }, to: { opacity: "1", transform: "translateY(0)" } },
        "fade-in":        { from: { opacity: "0" }, to: { opacity: "1" } },
        "scale-in":       { from: { transform: "scale(0.98)", opacity: "0" }, to: { transform: "scale(1)", opacity: "1" } },
        float: {
          "0%, 100%": { transform: "translate(0, 0) scale(1)" },
          "50%":      { transform: "translate(20px, -30px) scale(1.05)" },
        },
        "float-slow": {
          "0%, 100%": { transform: "translate(0, 0) scale(1)" },
          "50%":      { transform: "translate(-25px, 20px) scale(1.08)" },
        },
        "glow-pulse": {
          "0%, 100%": { boxShadow: "0 8px 24px -6px hsl(var(--brand-orange) / 0.45)" },
          "50%":      { boxShadow: "0 14px 32px -4px hsl(var(--brand-orange) / 0.7)" },
        },
        shimmer: {
          "0%":   { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up":   "accordion-up 0.2s ease-out",
        "fade-up":        "fade-up 0.5s ease-out forwards",
        "fade-in":        "fade-in 0.3s ease-out forwards",
        "scale-in":       "scale-in 0.2s ease-out",
        float:            "float 9s ease-in-out infinite",
        "float-slow":     "float-slow 13s ease-in-out infinite",
        "glow-pulse":     "glow-pulse 2.4s ease-in-out infinite",
        shimmer:          "shimmer 2.4s linear infinite",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config;
