import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      flexGrow: {
        1: '1',
        2: '2',
        3: '3',
        4: '4',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic':
          'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
      },
      colors: {
        primary: {
          10: '#6EA8FE',
          30: '#3D8BFD',
          50: '#0D6EFD',
          70: '#0A58CA',
          90: '#084298',
        },
        secondary: {
          10: '#A7ACB1',
          30: '#899197',
          50: '#6C757D',
          70: '#565E64',
          90: '#41464B',
        },
        success: {
          10: '#75B798',
          30: '#479F76',
          50: '#198754',
          70: '#146C43',
          90: '#0F5132',
        },
        danger: {
          10: '#EA868F',
          30: '#E35D6A',
          50: '#DC3545',
          70: '#B02A37',
          90: '#842029',
        },
        warning: {
          10: '#FFDA6A',
          30: '#FFCD39',
          50: '#FFC107',
          70: '#CC9A06',
          90: '#997404',
        },
        light: {
          10: '#FBFBFC',
          30: '#F8F9FA',
          50: '#E4E6EB',
          70: '#C6C7C8',
          90: '#959596',
        },
        dark: {
          10: '#7A7C7F',
          30: '#4D5154',
          50: '#212529',
          70: '#1A1E21',
          90: '#141619',
        }
      }
    },
  },
  plugins: [],
}
export default config
