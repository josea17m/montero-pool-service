/** @type {import('tailwindcss').Config} */
export default {
	content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
	theme: {
		extend: {
			colors: {
				primary: '#1765CE',
				secondary: '#176CCE',
				dark: '#093062',
			}
		},
	},
	plugins: [],
}
