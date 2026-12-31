import js from '@eslint/js';
import { defineConfig } from 'eslint/config';
import globals from 'globals';
import sonarjs from 'eslint-plugin-sonarjs';
import tseslint from 'typescript-eslint';

export default defineConfig(
	{ ignores: ['dist', 'distOut', 'lighthouse-report', 'playwright-report', 'test-results'] },
	js.configs.recommended,
	tseslint.configs.recommended,
	{
		linterOptions: { reportUnusedDisableDirectives: 'error' },
		plugins: { sonarjs },
		rules: {
			// Dead code
			'no-unreachable-loop': 'error',
			'no-useless-return': 'error',
			'sonarjs/no-commented-code': 'error',
			'sonarjs/no-dead-store': 'error',
			'sonarjs/no-unused-collection': 'error',
			// Repeated code, jscpd looks for the bigger blocks
			'sonarjs/no-all-duplicated-branches': 'error',
			'sonarjs/no-duplicated-branches': 'error',
			'sonarjs/no-identical-conditions': 'error',
			'sonarjs/no-identical-expressions': 'error',
			'sonarjs/no-identical-functions': 'error',
			// Hard to follow code
			'sonarjs/cognitive-complexity': 'error',
			eqeqeq: 'error',
		},
	},
	{ files: ['src/index.ts', 'tests/integration/**'], languageOptions: { globals: globals.browser } },
	{ files: ['**/*.mjs', 'webpack.config.ts'], languageOptions: { globals: globals.node } },
	// The CDN calls this one
	{ files: ['iac/functions.js'], languageOptions: { sourceType: 'script' }, rules: { '@typescript-eslint/no-unused-vars': ['error', { varsIgnorePattern: '^handler$' }], 'no-var': 'off' } }
);
