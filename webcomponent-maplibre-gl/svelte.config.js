import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';

export default {
	preprocess: vitePreprocess(),
	compilerOptions: {
		// Enable custom elements for all components
		// Tag names will be defined in each component using <svelte:options>
		customElement: true
	}
};
