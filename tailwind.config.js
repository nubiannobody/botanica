/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#F2F5F2',
          100: '#E5EBE4',
          200: '#C2D1C0',
          300: '#9FB89C',
          400: '#7C9E78',
          500: '#5A8355', // Main primary color
          600: '#4A6741',
          700: '#3A4D32',
          800: '#2A3324',
          900: '#1A1A15',
        },
        accent: {
          50: '#F9F6F3',
          100: '#F2EEE7',
          200: '#E6DDD0',
          300: '#D9CCB9',
          400: '#D4B78F', // Gold accent
          500: '#C9A678',
          600: '#B08F67',
          700: '#8C714F',
          800: '#6D563C',
          900: '#473828',
        },
        secondary: {
          50: '#F9F5F5',
          100: '#F3EBEA',
          200: '#E7D7D6',
          300: '#D5ADA6', // Dusty pink
          400: '#C38D84',
          500: '#B16D62',
          600: '#9D5A4E',
          700: '#7F483F',
          800: '#604941',
          900: '#403030',
        },
        earth: {
          50: '#F6F5F4',
          100: '#EDEBE9',
          200: '#D9D4D0',
          300: '#C5BBB5',
          400: '#B2A39A',
          500: '#9F8B80',
          600: '#8B7266',
          700: '#604941', // Rich brown
          800: '#493731',
          900: '#322520',
        },
        success: {
          50: '#F0F9F0',
          100: '#DCF1DE',
          200: '#BBE4BE',
          300: '#95D69A',
          400: '#70C877',
          500: '#4CAF50',
          600: '#3D8B40',
          700: '#2E6830',
          800: '#1F4520',
          900: '#102310',
        },
        warning: {
          50: '#FEF9F0',
          100: '#FDF3E0',
          200: '#FAE6C0',
          300: '#F6D8A0',
          400: '#F3CB80',
          500: '#EFBD60',
          600: '#C69B4D',
          700: '#9E783B',
          800: '#755629',
          900: '#4D3816',
        },
        error: {
          50: '#FDF2F2',
          100: '#FCE6E6',
          200: '#F8CCCC',
          300: '#F3B2B2',
          400: '#EF9999',
          500: '#EA7F7F',
          600: '#E66666',
          700: '#B25050',
          800: '#8F4040',
          900: '#5C2A2A',
        }
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'serif'],
        sans: ['Outfit', 'sans-serif'],
      },
      spacing: {
        '18': '4.5rem',
        '72': '18rem',
        '84': '21rem',
        '96': '24rem',
      },
      borderRadius: {
        '4xl': '2rem',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
      },
      boxShadow: {
        'soft': '0 4px 20px rgba(0, 0, 0, 0.05)',
        'subtle': '0 2px 10px rgba(0, 0, 0, 0.03)',
      }
    },
  },
  plugins: [],
};