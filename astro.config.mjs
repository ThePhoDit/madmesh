// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// https://astro.build/config
export default defineConfig({
	integrations: [
		starlight({
			title: 'MadMesh',
			//logo: { src: './src/assets/MadMesh.png' },
			favicon: '/favicon.png',
			defaultLocale: 'root',
			locales: {
				root: {
					label: 'Español',
					lang: 'es'
				}
			},
			social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/withastro/starlight' }],
			sidebar: [
				{
					label: 'Introducción',
					translations: {},
					items: [
						// Each item here is one entry in the navigation menu.
						{ label: 'MadMesh', slug: 'guides/intro' },
					],
				},
				{
					label: 'Reference',
					items: [{ autogenerate: { directory: 'reference' } }],
				},
			],
		}),
	],
});
