const plugin = require('tailwindcss/plugin');

module.exports = plugin(function({ addUtilities, theme, e }) {
  const kenBurnsUtilities = {
    '.animate-ken-burns': {
      animation: 'kenburns 20s ease-out infinite alternate'
    },
    '.animate-ken-burns-slow': {
      animation: 'kenburns 30s ease-out infinite alternate'
    },
    '.animate-ken-burns-fast': {
      animation: 'kenburns 10s ease-out infinite alternate'
    },
    '.animate-ken-burns-once': {
      animation: 'kenburns 20s ease-out forwards'
    }
  };

  addUtilities(kenBurnsUtilities);
}, {
  theme: {
    extend: {
      keyframes: {
        kenburns: {
          '0%': { 
            transform: 'scale(1) translate(0, 0)' 
          },
          '100%': { 
            transform: 'scale(1.3) translate(-50px, -30px)' 
          }
        }
      }
    }
  }
});
