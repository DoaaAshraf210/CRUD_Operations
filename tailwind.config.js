/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./projects/user/src/**/*.{html,ts}",
    "./projects/admin/src/**/*.{html,ts}",
  ],
  theme: {
    container: {
      center: true,
      padding: "1.25rem",
    },
  },
  plugins: [],
};
