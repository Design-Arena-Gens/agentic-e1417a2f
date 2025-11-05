/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./lib/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ["var(--font-sans)", "Inter", "system-ui", "sans-serif"]
      },
      colors: {
        brand: {
          50: "#f4f7ff",
          100: "#e6edff",
          200: "#cdd8ff",
          300: "#a2b8ff",
          400: "#7690ff",
          500: "#4c63ff",
          600: "#3a46f2",
          700: "#2d34d9",
          800: "#252aa8",
          900: "#232882"
        }
      },
      backgroundImage: {
        "radial-glow":
          "radial-gradient(circle at top, rgba(76,99,255,0.25), rgba(10,11,36,0.9))"
      }
    }
  },
  plugins: []
};
