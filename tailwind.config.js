/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,ts,tsx}'],

  presets: [require('nativewind/preset')],
  theme: {
    colors: {
      'bg-primary': 'rgb(var(--color-bg-primary) / <alpha-value>)',
    },
    extend: {
      fontFamily: {
        sans: ['Poppins_400Regular', 'sans-serif'],
        poppins: ['Poppins_400Regular'],
      },
    },
  },
  plugins: [
    ({ addBase }) =>
      addBase({
        ':root': {
          '--color-bg-primary': '26 26 26',
          '--color-rgb': 'rgb(255 0 0)',
        },
      }),
  ],
};
