/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        soil: {
          50: '#FAF6EE',
          100: '#F3EAD8',
          200: '#E5D3B3',
          300: '#D2B484',
          400: '#B88D56',
          500: '#9A6E3B',
          600: '#7C532B',
          700: '#5D3D20',
          800: '#3E2816',
          900: '#26180D',
        },
        paddy: {
          50: '#F1F7F0',
          100: '#DCECD9',
          200: '#B8DAB3',
          300: '#88C082',
          400: '#5AA153',
          500: '#3B8135',
          600: '#2A6326',
          700: '#1F4B1C',
          800: '#163614',
          900: '#0E240D',
        },
        turmeric: {
          50: '#FEF9EC',
          100: '#FCF0CD',
          200: '#F9DF96',
          300: '#F4C655',
          400: '#EDAB29',
          500: '#D98C12',
          600: '#B66B0B',
          700: '#8F4F0C',
          800: '#733F11',
          900: '#5E3412',
        },
        terracotta: {
          50: '#FDF4F1',
          100: '#FAE5DE',
          200: '#F4C9BC',
          300: '#EBA48E',
          400: '#DF7859',
          500: '#C85334',
          600: '#A83F24',
          700: '#87311C',
          800: '#6D291A',
          900: '#592418',
        }
      },
      fontFamily: {
        serif: ['"Fraunces"', '"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', '"Inter"', 'system-ui', 'sans-serif'],
        devanagari: ['"Noto Sans Devanagari"', '"Plus Jakarta Sans"', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
