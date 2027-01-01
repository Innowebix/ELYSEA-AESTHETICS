import type { Config } from "tailwindcss";
import tailwindcssAnimate from "tailwindcss-animate";

const config: Config = {
	darkMode: ["class"],
	content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
	theme: {
		extend: {
			colors: {
				porcelain: "#F8F0ED",
				cream: "#FBF7F1",
				sand: "#E7DAC8",
				blush: "#F2D7CD",
				petal: "#E4B3A4",
				rose: "#C4526A",
				"rose-text": "#923448",
				berry: "#B34A64",
				wine: "#8A2F48",
				gild: "#C9973F",
				"gild-text": "#76531A",
				plum: "#3A2430",
				ink: "#211219",
				sage: "#6F8560",
				mineral: "#4E7D8C",
				border: "hsl(var(--border))",
				background: "hsl(var(--background))",
				foreground: "hsl(var(--foreground))",
			},
			fontFamily: {
				display: ["var(--font-display)", "Georgia", "serif"],
				sans: ["var(--font-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
			},
			borderRadius: {
				lg: "var(--radius)",
				md: "calc(var(--radius) - 4px)",
				sm: "calc(var(--radius) - 8px)",
			},
			boxShadow: {
				lift: "0 24px 60px -24px rgba(58,36,48,.28)",
				glow: "0 0 60px -12px rgba(201,151,63,.45)",
			},
			keyframes: {
				"aurora-a": {
					"0%,100%": { transform: "translate(0,0) scale(1)" },
					"50%": { transform: "translate(60px,-40px) scale(1.15)" },
				},
				"aurora-b": {
					"0%,100%": { transform: "translate(0,0) scale(1.1)" },
					"50%": { transform: "translate(-70px,50px) scale(.95)" },
				},
			},
			animation: {
				"aurora-a": "aurora-a 19s ease-in-out infinite",
				"aurora-b": "aurora-b 24s ease-in-out infinite",
			},
		},
	},
	plugins: [tailwindcssAnimate],
};

export default config;
