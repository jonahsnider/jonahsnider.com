import cloudflare from '@cloudflare/oxlint-config';
import { defineConfig } from 'oxlint';

export default defineConfig({
	extends: [cloudflare],
	overrides: [{ files: ['**/*.astro'], globals: { Astro: 'readonly' } }],
	env: cloudflare.env,
	ignorePatterns: cloudflare.ignorePatterns,
	options: { typeAware: true, typeCheck: true },
	categories: { correctness: 'error', perf: 'error' },
});
