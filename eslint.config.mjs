import tsParser from '@typescript-eslint/parser';
import hardline from './.hardline/eslint.mjs'

export default [
  ...hardline,
  {
    files: ['**/*.ts'],
    languageOptions: { parser: tsParser },
  },
];
