import js from '@eslint/js';
import globals from 'globals';
import tseslint from 'typescript-eslint';

export default tseslint.config(
  { ignores: ['node_modules/', 'dist/'] },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    languageOptions: {
      globals: globals.node,
    },
    rules: {
      camelcase: 'error',
      'class-methods-use-this': 'error',
    },
  },
  {
    // knexfile usa module.exports (formato esperado pelo CLI do knex)
    files: ['knexfile.ts'],
    rules: {
      '@typescript-eslint/no-require-imports': 'off',
    },
  },
);
