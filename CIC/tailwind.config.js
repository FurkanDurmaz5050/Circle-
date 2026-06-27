/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        // Cosmos — deep indigo-violet
        void: '#08051f',
        midnight: '#0e0b2e',
        'indigo-deep': '#1a1240',
        'indigo-glow': '#261a52',
        // Sacred gold
        gold: { DEFAULT: '#d4af37', bright: '#e8b547', soft: '#b8923a' },
        // Ether
        'cyan-ether': '#7fb3d5',
        'cyan-bright': '#5bc0eb',
        // Mystic
        violet: { DEFAULT: '#9b59b6', deep: '#6b3f8c' },
        'mystic-purple': '#4a2c6d',
        // Star / text
        star: { DEFAULT: '#f8f9fa', dim: '#c8cde0', faint: '#6b7299' },
      },
      fontFamily: {
        display: ['Spectral_500Medium'],
        'display-italic': ['Spectral_500Medium_Italic'],
        ritual: ['Cinzel_500Medium'],
        sans: ['DMSans_400Regular'],
        'sans-medium': ['DMSans_500Medium'],
      },
      letterSpacing: {
        ritual: '2px',
      },
      borderRadius: {
        '2xl': '20px',
      },
    },
  },
  plugins: [],
};
