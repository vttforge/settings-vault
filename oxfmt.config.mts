import { defineConfig } from 'oxfmt';

/** The style `vttforge lint` formatted with. */
export default defineConfig({
  arrowParens: 'always',
  bracketSpacing: true,
  endOfLine: 'lf',
  jsxSingleQuote: false,
  printWidth: 100,
  semi: true,
  singleQuote: true,
  tabWidth: 2,
  trailingComma: 'all',
  useTabs: false,
  sortImports: { newlinesBetween: false },
  sortPackageJson: false,
  // `singleQuote` was a JavaScript setting: CSS keeps double quotes.
  overrides: [{ files: ['**/*.css'], options: { singleQuote: false } }],
  // Biome formatted none of these.
  ignorePatterns: ['**/*.hbs', '**/*.html', '**/*.md', '**/*.yml', '**/*.yaml'],
});
