/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    // More specific paths to avoid matching node_modules
    './sandboxes/**/src/**/*.{js,jsx,ts,tsx}',
    './sandboxes/**/public/**/*.html'
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
