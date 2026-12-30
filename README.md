# 🦊

No frills, super basic, vanilla React boilerplate.

The kit includes:

- [React 19](https://react.dev), with TypeScript 7
- [Vite 8](https://vite.dev)
- [Tailwind CSS 4](https://tailwindcss.com)
- [Vitest 5](https://vitest.dev) for unit tests and component tests
- [Playwright](https://playwright.dev) for end-to-end tests
- [Oxlint and Oxfmt](https://oxc.rs), with the anti-slop lint rules
- Aliases for `@`, `@assets` and `@components`
- [`AGENTS.md`](./AGENTS.md), which contains the instructions for coding agents

## Installation

You must have [Bun](https://bun.sh) and Node 22.12 or a newer version.

1. Install the packages: `bun install`
2. Install the test browser: `bunx playwright install chromium`
3. Start the development server: `bun run dev`

## Checks

To do all the checks at the same time, use this command:

```bash
bun run verify
```

To do one check, use one of these commands:

| Command            | Function                                                                      |
| ------------------ | ----------------------------------------------------------------------------- |
| `bun run check`    | Finds type errors                                                             |
| `bun run lint`     | Finds lint errors. `bun run lint:fix` corrects some of them                   |
| `bun run format`   | Formats the files. `bun run format:check` only finds errors                   |
| `bun run test`     | Does the Vitest tests. `bun run test:watch` does them again after each change |
| `bun run test:e2e` | Does the Playwright tests on a production build                               |

## Production build

1. Make the build: `bun run build`. Vite writes the files to the `dist` folder.
2. Examine the build in a browser: `bun run preview`
