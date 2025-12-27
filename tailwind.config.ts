import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        warm: {
          50: '#fef7f3',
          100: '#fdeee3',
          200: '#fbd9c6',
          300: '#f7be9d',
          400: '#f2986b',
          500: '#ee7a47',
          600: '#df5f2a',
          700: '#ba4a20',
          800: '#983d1e',
          900: '#7a351c',
        },
        sage: {
          50: '#f6f7f4',
          100: '#eaede5',
          200: '#d5dccb',
          300: '#b8c4a6',
          400: '#9ba882',
          500: '#7f8c66',
          600: '#647050',
          700: '#4f5841',
          800: '#424937',
          900: '#393e30',
        },
        cream: {
          50: '#fefdfb',
          100: '#fdfaf5',
          200: '#faf4e8',
          300: '#f5ead4',
          400: '#eed9b8',
          500: '#e4c59a',
          600: '#d4a977',
          700: '#b88d5a',
          800: '#98744c',
          900: '#7d6042',
        },
      },
    },
  },
  plugins: [],
};
export default config;

