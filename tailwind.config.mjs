/** @type {import('tailwindcss').Config} */
export default {
	content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
	theme: {
		extend: {
			// Sampled from the M&T logo (sun, navy) and from the pools we photograph (pool, aqua).
			colors: {
				ink: '#0B2A5C',
				body: '#38496A',
				pool: { DEFAULT: '#0B6A9E', deep: '#07486F' },
				aqua: { DEFAULT: '#E1F1F7', line: '#B9D8E5' },
				sun: { DEFAULT: '#FFC233', deep: '#E89A00' },
			},
			fontFamily: {
				sans: ['"Asap Variable"', 'system-ui', 'sans-serif'],
				display: ['Sansita', '"Asap Variable"', 'system-ui', 'sans-serif'],
			},
		},
	},
	plugins: [],
}
