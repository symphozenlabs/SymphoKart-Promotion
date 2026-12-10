import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

// SvelteKit 3: framework config lives in the sveltekit() plugin options.
export default defineConfig({
	plugins: [sveltekit({ adapter: adapter() })]
});
