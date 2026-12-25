/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Nunito', 'Noto Sans JP', 'system-ui', 'sans-serif']
      },
      colors: {
        mochi: {
          green: '#58CC02',
          greenDark: '#46A302',
          orange: '#FF9600',
          orangeDark: '#CC7700',
          yellow: '#FFE680',
          yellowDark: '#F5C518',
          butter: '#FFF4B8',
          teal: '#14B8A6',
          tealDark: '#0D9488',
          coral: '#FF4B4B',
          coralDark: '#D93838',
          cream: '#FFFDF5',
          cocoa: '#5C4033'
        }
      },
      keyframes: {
        shake: {
          '0%, 100%': { transform: 'translateX(0)' },
          '20%': { transform: 'translateX(-6px)' },
          '40%': { transform: 'translateX(6px)' },
          '60%': { transform: 'translateX(-4px)' },
          '80%': { transform: 'translateX(4px)' }
        },
        pop: {
          '0%': { transform: 'scale(0.92)', opacity: '0' },
          '70%': { transform: 'scale(1.04)', opacity: '1' },
          '100%': { transform: 'scale(1)', opacity: '1' }
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-6px)' }
        },
        wiggle: {
          '0%, 100%': { transform: 'rotate(-2deg)' },
          '50%': { transform: 'rotate(2deg)' }
        },
        bounceSoft: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-4px)' }
        }
      },
      animation: {
        shake: 'shake 0.38s ease-in-out',
        pop: 'pop 0.25s ease-out',
        float: 'float 3.2s ease-in-out infinite',
        wiggle: 'wiggle 1.8s ease-in-out infinite',
        'bounce-soft': 'bounceSoft 1.8s ease-in-out infinite'
      }
    }
  },
  plugins: []
};
