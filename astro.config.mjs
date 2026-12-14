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
					label: 'Primeros Pasos',
					translations: {},
					items: [
						// Each item here is one entry in the navigation menu.
						{ label: 'Conoce MadMesh', slug: 'first-steps/intro', translations: {} },
						{ label: 'Configura un companion', slug: 'first-steps/companion', translations: {} },
						{ label: 'Configura un repetidor', slug: 'first-steps/repeater', translations: {} },
						{ label: 'Configura una sala', slug: 'first-steps/room', translations: {} },
						{ label: 'Elige tu companion', slug: 'first-steps/companion-guide', translations: {} },
						{ label: 'Elige tu antena', slug: 'first-steps/antenna-guide', translations: {} },
						{ label: 'Construye un nodo solar', slug: 'first-steps/solar-node', translations: {} }
					],
				},
				{
					label: 'Herramientas',
					translations: {},
					items: [
						{ label: 'Mapa oficial', slug: 'tools/map', translations: {} },
						{ label: 'Mapa de cobertura', slug: 'tools/mesh-mapper', translations: {} },
						{ label: 'Análisis de la red', slug: 'tools/analysis', translations: {} }
					]
				},
				{
					label: 'Referencias',
					translations: {},
					items: [
						{ label: 'Companion', slug: 'reference/companion', translations: {} },
						{ label: 'Repetidor', slug: 'reference/repeater', translations: {} },
						{ label: 'Sala', slug: 'reference/room', translations: {} }
					],
				},
				{
					label: 'Cambios',
					translations: {},
					items: [
						{ label: 'Regiones', slug: 'changelog/regions', translations: {} },
						{ label: 'Número de bytes', slug: 'changelog/bytes', translations: {} }
					]
				}
			],
		}),
	],
});
