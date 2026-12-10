import type { Config } from 'tailwindcss'
import typography from '@tailwindcss/typography'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#5d9cec',
          hover: '#4a89dc',
          light: '#7db0f7',
        },
        secondary: {
          light: '#a0d2eb',
          dark: '#2a4a6a',
        },
        accent: {
          light: '#ffb7b2',
          dark: '#ff9b96',
        },
        muted: {
          light: '#8da1b9',
          dark: '#94a3b8',
        },
        background: {
          light: '#f8faff',
          dark: '#172033',
        },
        surface: {
          light: '#ffffff',
          dark: '#212c40',
        },
        border: {
          light: '#e1e8f0',
          dark: '#334155',
        },
        // Soft off-white text for dark mode (avoids harsh pure white on navy)
        ink: {
          strong: '#e4e9f1', // headings, bold
          soft: '#cdd5e1',   // body text
        },
      },
      fontFamily: {
        hand: ['"Patrick Hand"', 'cursive'],
        ui: ['var(--font-inter)', 'sans-serif'],
      },
    },
  },
  plugins: [typography],
}
export default config
