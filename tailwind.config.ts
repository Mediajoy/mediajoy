import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        cream: '#F5F5F0',
        navy: '#2B2D42',
        pink: '#E4B4D6',
        purple: '#C8A4E6',
        yellow: '#F5E6A3',
        mint: '#B4E7CE',
        blue: '#A8DADC',
        orange: '#F4A261',
      },
    },
  },
  plugins: [],
}
export default config