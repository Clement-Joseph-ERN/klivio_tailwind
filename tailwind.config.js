/** @type {import('tailwindcss').Config} */


tailwind.config = {
  darkMode: "media",
  theme: {
    extend: {
      colors: {
        primary: "#28482E",
        secondary: "#A0E9B1",
        tertiary: "#04773b",
        border : "gray",
      },

      backgroundImage: {
        degrade: "linear-gradient(to right, #28482E, #A0E9B1)",
      },

      fontFamily: {
        flame: ["flame", "cursive"],
      },
      },
    },
  };