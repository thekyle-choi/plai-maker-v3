import type { Config } from "tailwindcss";
import animate from "tailwindcss-animate";

const config: Config = {
	darkMode: ["class"],
	content: [
		"./src/**/*.{js,ts,jsx,tsx,mdx}",
	],
	theme: {
		extend: {
			fontFamily: {
				pretendard: [
					'Pretendard'
				]
			},
			colors: {
				background: 'var(--background)',
				foreground: 'var(--foreground)',
				card: {
					DEFAULT: 'var(--card)',
					foreground: 'var(--card-foreground)'
				},
				'card-foreground': 'var(--card-foreground)',
				popover: {
					DEFAULT: 'var(--popover)',
					foreground: 'var(--popover-foreground)'
				},
				'popover-foreground': 'var(--popover-foreground)',
				primary: {
					DEFAULT: 'var(--primary)',
					foreground: 'var(--primary-foreground)',
					light: 'var(--primary-light)',
					hover: 'var(--primary-hover)',
				},
				'primary-foreground': 'var(--primary-foreground)',
				secondary: {
					DEFAULT: 'var(--secondary)',
					foreground: 'var(--secondary-foreground)'
				},
				'secondary-foreground': 'var(--secondary-foreground)',
				muted: {
					DEFAULT: 'var(--muted)',
					foreground: 'var(--muted-foreground)'
				},
				'muted-foreground': 'var(--muted-foreground)',
				accent: {
					DEFAULT: 'var(--accent)',
					foreground: 'var(--accent-foreground)'
				},
				'accent-foreground': 'var(--accent-foreground)',
				destructive: {
					DEFAULT: 'var(--destructive)',
					foreground: 'var(--destructive-foreground)'
				},
				border: 'var(--border)',
				input: 'var(--input)',
				ring: 'var(--ring)',
				success: 'var(--success)',
				warning: 'var(--warning)',
				error: 'var(--destructive)',
				info: 'var(--info)',
				'chart-1': 'var(--chart-1)',
				'chart-2': 'var(--chart-2)',
				'chart-3': 'var(--chart-3)',
				'chart-4': 'var(--chart-4)',
				'chart-5': 'var(--chart-5)',
				sidebar: 'var(--sidebar)',
				'sidebar-foreground': 'var(--sidebar-foreground)',
				'sidebar-primary': 'var(--sidebar-primary)',
				'sidebar-primary-foreground': 'var(--sidebar-primary-foreground)',
				'sidebar-accent': 'var(--sidebar-accent)',
				'sidebar-accent-foreground': 'var(--sidebar-accent-foreground)',
				'sidebar-border': 'var(--sidebar-border)',
				'sidebar-ring': 'var(--sidebar-ring)',
				surface: 'var(--surface)',
				'surface-foreground': 'var(--surface-foreground)',
				code: 'var(--code)',
				'code-foreground': 'var(--code-foreground)',
				'code-highlight': 'var(--code-highlight)',
				'code-number': 'var(--code-number)',
				selection: 'var(--selection)',
				'selection-foreground': 'var(--selection-foreground)',
			},
			borderRadius: {
				lg: 'var(--radius)',
				md: 'calc(var(--radius) - 2px)',
				sm: 'calc(var(--radius) - 4px)'
			},
			spacing: {
				// 커스텀 간격 (기존 common.scss 호환)
				"4.5": "18px",
				"13": "52px",
				"15": "60px",
				"18": "72px",
			},
			backgroundImage: {
				'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
				'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))'
			},
			keyframes: {
				"collapsible-down": {
					from: { height: "0" },
					to: { height: "var(--radix-collapsible-content-height)" },
				},
				"collapsible-up": {
					from: { height: "var(--radix-collapsible-content-height)" },
					to: { height: "0" },
				},
				"pulse-subtle": {
					"0%, 100%": { opacity: "1" },
					"50%": { opacity: "0.7" },
				},
				shimmer: {
					"0%": { transform: "translateX(-100%)" },
					"100%": { transform: "translateX(100%)" },
				},
				fadeIn: {
					"0%": { opacity: "0" },
					"100%": { opacity: "1" },
				},
				fadeOut: {
					"0%": { opacity: "1" },
					"100%": { opacity: "0" },
				},
				slideUp: {
					"0%": { opacity: "0", transform: "translateY(8px)" },
					"100%": { opacity: "1", transform: "translateY(0)" },
				},
				shake: {
					"0%, 100%": { transform: "rotate(0deg)" },
					"20%, 60%": { transform: "rotate(-5deg)" },
					"40%, 80%": { transform: "rotate(5deg)" },
				},
			},
			animation: {
				"collapsible-down": "collapsible-down 0.2s ease-out",
				"collapsible-up": "collapsible-up 0.2s ease-out",
				fadeIn: 'fadeIn 0.2s ease-out',
				scaleIn: 'scaleIn 0.2s ease-out',
				slideUp: 'slideUp 0.3s ease-out',
				shake: 'shake 0.4s ease-in-out',
			}
		}
	},
	plugins: [animate, require("tailwindcss-animate")],
};
export default config;
