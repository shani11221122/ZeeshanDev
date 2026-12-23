/** @type {import('tailwindcss').Config} */
export default {
  // "content" tells Tailwind which files to scan for class names.
  // It only generates CSS for classes it actually finds in these files.
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      // Custom color tokens for our dark, developer-dashboard theme.
      // Using these names (bg-surface, text-muted, etc.) everywhere keeps
      // the whole site's colors consistent and easy to change from one place.
      colors: {
        base: "rgb(var(--base) / <alpha-value>)", surface: "rgb(var(--surface) / <alpha-value>)", surface2: "rgb(var(--surface2) / <alpha-value>)",
        border: "rgb(var(--ink) / 0.16)", muted: "rgb(var(--muted) / <alpha-value>)", ink: "rgb(var(--ink) / <alpha-value>)",
        emerald: { DEFAULT: "rgb(var(--accent) / <alpha-value>)", soft: "rgb(var(--accent) / 0.12)" },
        indigo: { DEFAULT: "rgb(var(--accent) / <alpha-value>)", soft: "rgb(var(--accent) / 0.12)" },
        amber: { DEFAULT: "rgb(var(--accent) / <alpha-value>)" },
      },
      fontFamily: {
        display: ["Bricolage Grotesque", "sans-serif"],
        // IBM Plex Sans = body text (clean, readable)
        sans: ["IBM Plex Sans", "sans-serif"],
        // IBM Plex Mono = labels, badges, code-like snippets
        mono: ["IBM Plex Mono", "monospace"],
      },
      boxShadow: {
        glow: "none",
      },
    },
  },
  plugins: [],
};
