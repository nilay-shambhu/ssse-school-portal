/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // PRD Brand Palette
        'primary-green': '#65B45F',
        'leaf-green': '#A5C94E',
        'dark-green': '#357D48',
        'tree-brown': '#65432F',
        cream: '#F8F8F2',
        'light-green': '#EFF6E9',
        charcoal: '#292D27',

        // Stitch DESIGN.md Semantic Surface & Tone Tokens
        primary: '#1d6d21',
        'on-primary': '#ffffff',
        'primary-container': '#65b45f',
        'on-primary-container': '#004309',
        secondary: '#4d6700',
        'on-secondary': '#ffffff',
        'secondary-container': '#c8ed6e',
        'on-secondary-container': '#516b00',
        tertiary: '#226c39',
        'on-tertiary': '#ffffff',
        'tertiary-container': '#69b277',
        'on-tertiary-container': '#00421c',
        surface: '#f8fbf1',
        'surface-bright': '#f8fbf1',
        'surface-dim': '#d8dbd2',
        'surface-container-lowest': '#ffffff',
        'surface-container-low': '#f2f5eb',
        'surface-container': '#ecefe6',
        'surface-container-high': '#e6e9e0',
        'surface-container-highest': '#e0e4da',
        'on-surface': '#191d17',
        'on-surface-variant': '#40493d',
        outline: '#707a6c',
        'outline-variant': '#c0cab9',
        error: '#ba1a1a',
        'on-error': '#ffffff',
        'error-container': '#ffdad6',
        'on-error-container': '#93000a',
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        body: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        leaf: '1.25rem 0.25rem 1.25rem 1.25rem',
        card: '1rem',
      },
      boxShadow: {
        'level-1': '0 4px 20px -2px rgba(41, 45, 39, 0.05), 0 2px 6px -1px rgba(101, 180, 95, 0.04)',
        'level-2': '0 12px 32px -4px rgba(41, 45, 39, 0.08), 0 4px 12px -2px rgba(53, 125, 72, 0.06)',
        'level-3': '0 24px 48px -8px rgba(41, 45, 39, 0.14), 0 8px 16px -4px rgba(101, 67, 47, 0.08)',
      },
    },
  },
  plugins: [],
};
