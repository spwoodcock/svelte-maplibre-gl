import { defineConfig } from 'vite';
import { svelte } from '@sveltejs/vite-plugin-svelte';

export default defineConfig({
	plugins: [
		svelte({
			compilerOptions: {
				customElement: true
			}
		})
	],
	build: {
		lib: {
			entry: 'src/index.ts',
			formats: ['es'],
			fileName: 'index'
		},
		rollupOptions: {
			// Only externalize maplibre-gl as it's a peer dependency
			// Svelte should be bundled into the output for standalone web components
			external: ['maplibre-gl'],
			output: {
				// Preserve module structure for better tree-shaking
				preserveModules: false,
				// Ensure proper exports
				exports: 'named'
			}
		},
		// Ensure CSS is extracted
		cssCodeSplit: true
	}
});
