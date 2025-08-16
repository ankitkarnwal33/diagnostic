/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./*.html", "./src/**/*.{html,js}", "./script.js"],
  theme: {
    extend: {
      fontFamily: {
        montserrat: ["Montserrat", "sans-serif"],
      },
      backgroundImage: {
        mainBackground: "url('/public/images/Ryan.png')",
      },
      screens: {
        mobile: "500px",
      },
    },
  },
  plugins: [],
};
