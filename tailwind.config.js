/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        elite:   ['"Special Elite"', 'serif'],
        courier: ['"Courier Prime"', 'monospace'],
        rye:     ['"Rye"', 'serif'],
      },
      colors: {
        wood: {
          darkest: '#1a1008',
          dark:    '#2c1a0a',
          mid:     '#3d2510',
          light:   '#5a3818',
          grain:   '#6b4820',
          highlight:'#8a6030',
        },
        paper: {
          dark:    '#b89050',
          base:    '#d4b870',
          light:   '#e8d090',
          cream:   '#f0e4b0',
          white:   '#f8f0d0',
          line:    'rgba(100,70,20,0.18)',
        },
        ink: {
          black:   '#1a0e04',
          dark:    '#2a1a08',
          mid:     '#3a2a10',
          faded:   '#5a4020',
          stamp:   '#8b1a1a',
          olive:   '#3a5020',
          olivelt: '#4a6228',
        },
        folder: {
          tan:     '#c8a050',
          shadow:  '#8a6828',
          tab:     '#d4b060',
        },
      },
      boxShadow: {
        'drawer':   '0 10px 40px rgba(0,0,0,0.8), inset 0 2px 0 rgba(255,255,255,0.04)',
        'folder':   '2px 4px 12px rgba(0,0,0,0.5), 0 1px 0 rgba(255,255,255,0.05)',
        'folder-hover': '4px 8px 24px rgba(0,0,0,0.6)',
        'paper':    '0 2px 8px rgba(0,0,0,0.25), inset 0 1px 0 rgba(255,255,255,0.4)',
        'stamp-red':'0 0 0 2px #8b1a1a, 0 0 8px rgba(139,26,26,0.3)',
        'inset-paper': 'inset 0 2px 6px rgba(0,0,0,0.15)',
        'btn-mil':  '0 3px 0 rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.1)',
      },
      keyframes: {
        drawerOpen: {
          '0%':   { transform: 'translateY(-20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)',     opacity: '1' },
        },
        folderPull: {
          '0%':   { transform: 'translateY(0) rotate(0deg)' },
          '30%':  { transform: 'translateY(-6px) rotate(-1deg)' },
          '100%': { transform: 'translateY(-3px) rotate(0deg)' },
        },
        pageFlip: {
          '0%':   { transform: 'rotateX(-15deg) translateY(-10px)', opacity: '0' },
          '100%': { transform: 'rotateX(0deg) translateY(0)',        opacity: '1' },
        },
        stampSlam: {
          '0%':   { transform: 'scale(3) rotate(-5deg)', opacity: '0' },
          '60%':  { transform: 'scale(0.9) rotate(-2deg)', opacity: '1' },
          '80%':  { transform: 'scale(1.05) rotate(-2deg)' },
          '100%': { transform: 'scale(1) rotate(-2deg)', opacity: '0.9' },
        },
        fadeSlideUp: {
          '0%':   { transform: 'translateY(12px)', opacity: '0' },
          '100%': { transform: 'translateY(0)',    opacity: '1' },
        },
      },
      animation: {
        'drawer-open':  'drawerOpen 0.5s cubic-bezier(0.22,1,0.36,1) both',
        'folder-pull':  'folderPull 0.3s ease both',
        'page-flip':    'pageFlip 0.4s cubic-bezier(0.22,1,0.36,1) both',
        'stamp-slam':   'stampSlam 0.4s cubic-bezier(0.22,1,0.36,1) both',
        'fade-slide-up':'fadeSlideUp 0.4s ease both',
      },
    },
  },
  plugins: [],
};
