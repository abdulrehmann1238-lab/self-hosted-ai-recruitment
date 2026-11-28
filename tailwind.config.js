/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: {
          main: '#F7F8F6',
          surface: '#FFFFFF',
          subtle: '#F0F3F0',
          elevated: '#FFFFFF',
        },
        text: {
          primary: '#202923',
          secondary: '#77817A',
          muted: '#9BA39D',
        },
        brand: {
          primary: '#527563',
          secondary: '#799887',
          dark: '#1C2921',
          accent: '#527563',
        },
        soft: {
          green: '#E9F1EB',
          blue: '#EAF0F3',
          warm: '#F3F0E9',
        },
        border: {
          subtle: '#E8ECE8',
          DEFAULT: '#E8ECE8',
        },
        status: {
          warning: '#B88748',
          error: '#B85F5B',
          success: '#59846A',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        heading: ['Manrope', 'Inter', 'sans-serif'],
      },
      borderRadius: {
        'card': '12px',
      },
      boxShadow: {
        'subtle': '0 1px 3px 0 rgba(32, 41, 35, 0.04), 0 1px 2px -1px rgba(32, 41, 35, 0.04)',
        'card': '0 4px 6px -1px rgba(32, 41, 35, 0.03), 0 2px 4px -2px rgba(32, 41, 35, 0.03)',
        'elevated': '0 10px 15px -3px rgba(32, 41, 35, 0.05), 0 4px 6px -4px rgba(32, 41, 35, 0.05)',
      }
    },
  },
  plugins: [],
}
