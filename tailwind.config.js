/** @type {import('tailwindcss').Config} */
export default {
  // darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    darkMode: "class",
    extend: {
      colors: {
        "form-head": "var(--form-head)", // ✅ now you can use text-form-head
        primary: "var(--primary)",
        "bg-primary": "var(--bg-primary)",
        "bg-secondary": "var(--bg-secondary)",
      },
      // fontFamily: {
      //   sans: [
      //     "-apple-system",
      //     "BlinkMacSystemFont",
      //     '"Segoe UI"',
      //     "sans-serif",
      //   ],
      // },
    },
  },
  plugins: [],
};
