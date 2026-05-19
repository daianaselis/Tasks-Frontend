/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        pink: {
          50:  "#FDF6F9",
          100: "#FDE8F2",
          200: "#F7E0EE",
          300: "#D4A8C7",
          400: "#E8A4C4",
          500: "#D4537E",
          600: "#C04570",
        },
        plum: {
          DEFAULT: "#7C3E66",
        },
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans:  ['"DM Sans"', 'sans-serif'],
      },
      borderRadius: {
        '4xl': '2rem',
      },
    },
  },
  plugins: [],
}