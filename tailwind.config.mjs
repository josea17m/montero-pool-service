/** @type {import('tailwindcss').Config} */
export default {
	content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
	theme: {
		extend: {
			colors: {
				primary: '#1765CE',
				secondary: '#0ea5e9',
				dark:    '#093062',
				deep:    '#050a14',
				accent:  '#38bdf8',
			},
			fontFamily: {
				sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
				brand: ['Fredoka', 'sans-serif'],
			},
			backgroundImage: {
				'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
				'hero-gradient': 'linear-gradient(135deg, #050a14 0%, #0d1f3c 100%)',
				'brand-gradient': 'linear-gradient(135deg, #1765CE 0%, #0ea5e9 100%)',
			},
			animation: {
				'float': 'float 6s ease-in-out infinite',
				'float-slow': 'float 10s ease-in-out infinite',
				'fade-up': 'fadeUp 0.7s ease forwards',
				'blob': 'blob 8s ease-in-out infinite',
				'gradient': 'gradient 6s ease infinite',
				'pulse-slow': 'pulse 8s ease-in-out infinite',
				'spin-slow': 'spin 20s linear infinite',
			},
			keyframes: {
				float: {
					'0%, 100%': { transform: 'translateY(0px)' },
					'50%':       { transform: 'translateY(-20px)' },
				},
				fadeUp: {
					'0%':   { opacity: '0', transform: 'translateY(30px)' },
					'100%': { opacity: '1', transform: 'translateY(0)' },
				},
				blob: {
					'0%, 100%': { borderRadius: '60% 40% 30% 70% / 60% 30% 70% 40%' },
					'50%':      { borderRadius: '30% 60% 70% 40% / 50% 60% 30% 60%' },
				},
				gradient: {
					'0%, 100%': { backgroundPosition: '0% 50%' },
					'50%':      { backgroundPosition: '100% 50%' },
				},
			},
			boxShadow: {
				'glow':     '0 0 40px rgba(23, 101, 206, 0.25)',
				'glow-lg':  '0 0 80px rgba(23, 101, 206, 0.35)',
				'card':     '0 1px 3px rgba(0,0,0,0.06), 0 8px 24px rgba(0,0,0,0.06)',
				'card-hover': '0 4px 6px rgba(0,0,0,0.04), 0 20px 40px rgba(23,101,206,0.12)',
			},
		},
	},
	plugins: [],
}
