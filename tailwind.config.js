// tailwind.config.js
module.exports = {
  theme: {
    extend: {
      keyframes: {
        'loading-bar': {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(100%)' },
        },
        blink: {
          '0%, 50%, 100%': { opacity: 1 },
          '25%, 75%': { opacity: 0 },
        },
      },
      animation: {
        'loading-bar': 'loading-bar 1s infinite linear',
        'blink': 'blink 1s infinite',
      },
    },
  },
  plugins: [],
};
