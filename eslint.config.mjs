import { defineConfig, globalIgnores } from 'eslint/config';
import { nodeConfig, setDirectoryConfigs } from 'eslint-config-brightspace';

export default defineConfig([
	setDirectoryConfigs([
		...nodeConfig,
		{
			languageOptions: {
				parserOptions: {
					ecmaVersion: 2025,
					type: 'module',
				}
			},
			rules: {
				strict: 'off',
				'no-unused-vars': ['error', { caughtErrorsIgnorePattern: '^ignore$' }],
			},
		},
		globalIgnores([
			'coverage',
			'!packages/node_modules/',
		]),
	])
]);
