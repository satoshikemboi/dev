/** @type {import('tailwindcss').Config} */
export default {
    content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
    theme: {
      extend: {
        colors: {
          bg: "#0a0a0a",
          surface: "#111111",
          border: "#1e1e1e",
          text: "#f0ede8",
          muted: "#6b6860",
          accent: "#d4f53c",
        },
        fontFamily: {
          display: ['Syne', 'sans-serif'],
          mono: ['"DM Mono"', 'monospace'],
        },
        fontFamily: { mono: ["JetBrains Mono", "monospace"] },
        borderRadius: {
          custom: '2px',
        }
      },
    },
    plugins: [],
  }