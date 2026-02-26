/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        // Swayamvar & General
        "primary": "#b54c17",
        "background-light": "#f8f6f6",
        "background-dark": "#211611",
        "swayamvar-gold": "#D4A056",
        "swayamvar-light": "#F4E5C0",
        "deep-sepia": "#4A3B32",
        "off-white": "#FDF8F0",

        // The Bow
        "saffron": "#B34A18",
        "rust": "#5C230D",
        "cream": "#FDF8F0",
        "sepia": "#4A3B32",

        // Vidai
        "vermillion": "#801616",
        "night-shadow": "#2B0A0A",

        // Vanvaas
        "forest-dark": "#3E3B30",
        "khadi": "#F4F1EA",
        "gold": "#D4AF37",
      },
      fontFamily: {
        "display": ["Cinzel Decorative", "Noto Serif", "serif"],
        "body": ["Cormorant Garamond", "serif"],
        "ui": ["Tenor Sans", "sans-serif"],
        "epilogue": ["Epilogue", "sans-serif"]
      },
      animation: {
        'fade-up': 'fadeUp 1.5s cubic-bezier(0.2, 0.8, 0.2, 1) forwards',
        'float-particle': 'float 8s ease-in-out infinite',
        'pulse-glow': 'pulseGlow 4s ease-in-out infinite',
        'reveal-up': 'revealUp 1.5s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'float-up': 'floatUp linear infinite',
        'fade-in': 'fadeIn 2s ease-out forwards',
        'sway-slow': 'sway 8s ease-in-out infinite alternate',
        'sway-medium': 'sway 6s ease-in-out infinite alternate-reverse',
        'sway-fast': 'sway 5s ease-in-out infinite alternate',
        'sway-left': 'sway-left 8s ease-in-out infinite',
        'sway-right': 'sway-right 9s ease-in-out infinite',
        'slideDown': 'slideDown 1.5s ease-in-out infinite',
        'float-text': 'float-text 6s ease-in-out infinite'
      },
      keyframes: {
        fadeUp: {
          from: { opacity: 0, transform: 'translateY(20px)' },
          to: { opacity: 1, transform: 'translateY(0)' }
        },
        float: {
          '0%, 100%': { transform: 'translateY(0) translateX(0)', opacity: 0 },
          '25%': { opacity: 0.6 },
          '50%': { transform: 'translateY(-20px) translateX(10px)', opacity: 0.8 },
          '100%': { transform: 'translateY(-60px) translateX(-10px)', opacity: 0 },
        },
        'float-text': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' }
        },
        pulseGlow: {
          '0%, 100%': { opacity: 0.3, transform: 'scale(1)' },
          '50%': { opacity: 0.6, transform: 'scale(1.1)' },
        },
        revealUp: {
          '0%': { transform: 'translateY(100px)', opacity: 0 },
          '100%': { transform: 'translateY(0)', opacity: 1 },
        },
        floatUp: {
          '0%': { transform: 'translateY(100vh) rotate(0deg) scale(0.8)', opacity: 0 },
          '10%': { opacity: 0.8 },
          '90%': { opacity: 0.6 },
          '100%': { transform: 'translateY(-20vh) rotate(360deg) scale(1)', opacity: 0 }
        },
        fadeIn: {
          '0%': { opacity: 0, transform: 'translateY(20px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' }
        },
        sway: {
          '0%': { transform: 'rotate(-2deg) translateX(-10px)' },
          '100%': { transform: 'rotate(2deg) translateX(10px)' },
        },
        'sway-left': {
          '0%, 100%': { transform: 'rotate(-2deg)' },
          '50%': { transform: 'rotate(1deg)' },
        },
        'sway-right': {
          '0%, 100%': { transform: 'rotate(2deg)' },
          '50%': { transform: 'rotate(-1deg)' },
        },
        slideDown: {
          '0%': { transform: 'translateY(-100%)', opacity: 0 },
          '50%': { opacity: 1 },
          '100%': { transform: 'translateY(100%)', opacity: 0 }
        }
      },
      backgroundImage: {
        "grain": "url('data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22 opacity=%220.04%22/%3E%3C/svg%3E')",
      }
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
    require('@tailwindcss/forms'),
    require('@tailwindcss/aspect-ratio'),
    require('@tailwindcss/container-queries')
  ],
}
