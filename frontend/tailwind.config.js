/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        "dark-blue": "#08283b",
        "dark-blue-hover": "#061c2a",
        "body-secondary": "#395362",
        "body-tertiary": "#5a6f7c",
        "stroke-default": "#e6eaeb",
        "stroke-medium": "#b2bcc2",
        "overlay-primary": "#ececeb",
        "badge-fill": "#b2bcc2",
        "badge-stroke": "#395362",
        "bg-light": "#fdfdfd",
        "bg-sidebar": "#222220",
        "error-heading": "#c81e1e",
        "avatar-gray": "#c3c3c2",
      },
      fontFamily: {
        inter: ["Inter", "sans-serif"],
      },
      maxWidth: {
        content: "1200px",
      },
    },
  },
  plugins: [],
};
