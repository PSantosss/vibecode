/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        "mg-primary": "var(--primary)",
        "mg-primary-lighter": "var(--primary-lighter)",
        "mg-primary-faded": "var(--primary-faded)",
        "mg-primary-foreground": "var(--primary-foreground)",
        "mg-secondary": "var(--secondary)",
        "mg-secondary-foreground": "var(--secondary-foreground)",
        "mg-background": "var(--background)",
        "mg-foreground": "var(--foreground)",
        "mg-muted-foreground": "var(--muted-foreground)",
        "mg-helper-neutral": "var(--helper-neutral)",
        "mg-text-placeholder": "var(--text-placeholder)",
        "mg-card": "var(--card)",
        "mg-popover": "var(--popover)",
        "mg-border": "var(--border)",
        "mg-input": "var(--input)",
        "mg-section-neutral": "var(--section-background-neutral)",
        "mg-section-brand": "var(--section-background-brand)",
        "mg-link-primary": "var(--link-primary)",
        "mg-link-hover": "var(--link-hover)",
        "mg-destructive": "var(--destructive)",
        "mg-red-light": "var(--red-light)",
        "mg-green": "var(--green)",
        "mg-orange": "var(--orange)",
        "mg-blue": "var(--blue)",
        "mg-yellow": "var(--yellow)",
      },
      fontFamily: {
        sans: ["Lato", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      boxShadow: {
        "mg-card": "0 12px 30px rgba(13, 109, 110, 0.08)",
      },
      borderRadius: {
        mg: "var(--radius)",
      },
    },
  },
  plugins: [],
};
