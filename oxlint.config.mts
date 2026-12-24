import { defineConfig } from 'oxlint';

/**
 * As close to Biome's recommended set, which the config of `vttforge lint`
 * starts from, as `bun lint` gets.
 */
export default defineConfig({
  categories: { correctness: 'error', suspicious: 'error' },
  env: { browser: true, es2024: true, node: true },
  options: { reportUnusedDisableDirectives: 'error' },
  rules: {
    // Biome recommended rules that oxlint files under other categories.
    'default-case-last': 'error',
    'dot-notation': 'error',
    eqeqeq: ['error', 'always', { null: 'ignore' }],
    'no-case-declarations': 'error',
    'no-empty': 'error',
    'no-prototype-builtins': 'error',
    'no-return-assign': 'error',
    'no-template-curly-in-string': 'error',
    'no-unneeded-ternary': 'error',
    'typescript/adjacent-overload-signatures': 'error',
    'typescript/ban-ts-comment': 'error',
    'typescript/no-empty-interface': 'error',
    'typescript/no-empty-object-type': 'error',
    'typescript/prefer-namespace-keyword': 'error',
    'no-useless-catch': 'error',
    'no-useless-constructor': 'error',
    'no-useless-rename': 'error',
    'no-useless-computed-key': 'error',
    'no-var': 'error',
    'prefer-arrow-callback': 'error',
    'prefer-const': 'error',
    'prefer-exponentiation-operator': 'error',
    'prefer-template': 'error',
    'typescript/no-explicit-any': 'error',
    'typescript/no-non-null-assertion': 'error',
    // Turned on by hand in the config of `vttforge lint`.
    'no-console': ['warn', { allow: ['error', 'warn'] }],
    'typescript/consistent-type-imports': 'error',
    'unicorn/prefer-node-protocol': 'error',
    // An empty class is a stand-in for a Foundry base class, as Biome allowed.
    'typescript/no-extraneous-class': ['error', { allowEmpty: true }],

    // In oxlint's `suspicious`, with nothing like it in Biome's recommended set.
    // Foundry's own API is full of `_prepareContext` and friends.
    'no-underscore-dangle': 'off',
    'no-shadow': 'off',
    // Its fix adds `cause` to thrown errors, which changes what a caller sees.
    'preserve-caught-error': 'off',
    'unicorn/consistent-function-scoping': 'off',
    // Its fix is `toSorted` and `toReversed` (ES2023).
    'unicorn/no-array-reverse': 'off',
    'unicorn/no-array-sort': 'off',
    // `export {}` is what makes a `.d.ts` with `declare global` a module.
    'unicorn/require-module-specifiers': 'off',
  },
  overrides: [
    {
      // The printed report of the end-to-end script is its deliverable.
      files: ['e2e/**'],
      rules: { 'no-console': 'off' },
    },
  ],
});
