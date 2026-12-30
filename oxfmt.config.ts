import { defineConfig } from 'oxfmt';

export default defineConfig({
  printWidth: 80,
  singleQuote: true,
  sortImports: { internalPattern: ['@/', '@assets/', '@components/'] },
  sortTailwindcss: { stylesheet: './src/css/global.css' },
  ignorePatterns: [
    '.agents/**',
    '.claude/**',
    '.codex/**',
    '.cursor/**',
    '.gemini/**',
    '.opencode/**',
    'tools/oxlint/anti-slop/**',
  ],
});
