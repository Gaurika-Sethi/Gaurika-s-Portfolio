/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      fontWeight: {
        'gg': '50', // Custom name and corresponding CSS font-weight value
        'semi-bold-custom': '650', // Another example
      },
    },
  },
  plugins: [],
};
