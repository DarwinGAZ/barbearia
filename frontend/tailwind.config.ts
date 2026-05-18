import type { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./app/**/*.{js,ts,jsx,tsx,mdx}",
        "./components/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                gold: "var(--color-gold)",
                "gold-hover": "var(--color-gold-hover)",
            },
        },
    },
    plugins: [],
};

export default config;
