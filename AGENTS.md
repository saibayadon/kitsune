# kitsune

This project is a starter kit for React. This file contains the instructions for coding agents.
The instructions for persons are in `README.md`.

## Before you complete a task

Make sure that `bun run verify` shows no errors. This command does all the checks and shows all the
errors together. The project has no CI. Thus, no other check finds your errors.

To do one check, use one of these commands:

| Command            | Function                                                                                    |
| ------------------ | ------------------------------------------------------------------------------------------- |
| `bun run check`    | Finds type errors                                                                           |
| `bun run lint`     | Finds lint errors. `bun run lint:fix` corrects some of them                                 |
| `bun run format`   | Formats the files. `bun run format:check` only finds errors                                 |
| `bun run test`     | Does the Vitest tests one time. To do some of the tests, add a path: `bun run test src/lib` |
| `bun run test:e2e` | Makes a production build and does the Playwright tests on it                                |

On a new computer, do these steps first:

1. Enter `bun install`.
2. Enter `bunx playwright install chromium`.

## Software

The project uses React 19, Vite 8, TypeScript 7, Tailwind CSS 4, Vitest 5, Playwright, Oxlint, and
Oxfmt. The package manager is Bun. The project does not use ESLint, Prettier, Babel, SWC, or PostCSS.

These versions are possibly newer than your training data. Do not use only your memory. Read the
documentation:

| Software | List of pages                 | Example of a page in Markdown                      |
| -------- | ----------------------------- | -------------------------------------------------- |
| React    | `https://react.dev/llms.txt`  | `https://react.dev/reference/react/useEffect.md`   |
| Vite     | `https://vite.dev/llms.txt`   | `https://vite.dev/guide/features.md`               |
| Vitest   | `https://vitest.dev/llms.txt` | `https://vitest.dev/api/browser/react.md`          |
| Oxc      | `https://oxc.rs/llms.txt`     | `https://oxc.rs/docs/guide/usage/linter/config.md` |

### Old code that is incorrect in this project

Do not use the code in the first column. Use the code in the second column.

| Incorrect                                 | Correct                                       |
| ----------------------------------------- | --------------------------------------------- |
| `forwardRef(...)`                         | `ref` as a prop                               |
| `<ThemeContext.Provider value={theme}>`   | `<ThemeContext value={theme}>`                |
| `propTypes`, `defaultProps`               | TypeScript types and default parameter values |
| `import { ReactNode } from 'react'`       | `import type { ReactNode } from 'react'`      |
| `enum`, `namespace`, parameter properties | Union types and objects with `as const`       |
| `baseUrl` in a `tsconfig` file            | `paths` with relative paths                   |
| `vite-tsconfig-paths`, `resolve.alias`    | `paths` in `tsconfig.app.json`                |
| `build.rollupOptions`, `esbuild` (Vite)   | `build.rolldownOptions`, `oxc`                |
| `tailwind.config.js`, `postcss.config.js` | `@theme` in `src/css/global.css`              |
| `@testing-library/react`, `jsdom`         | `vitest-browser-react`                        |
| `toHaveTextContent(/text/)` (Vitest)      | `toMatchTextContent(/text/)`                  |

## Location of code

- `src/main.tsx` starts the application in `index.html`.
- `src/components` contains the React components. The alias is `@components/*`.
- `src/lib` contains the shared code that is not a component. The alias is `@/lib/*`.
- `src/assets` contains the images and other assets. The alias is `@assets/*`.
- `src/css/global.css` contains the global styles and the Tailwind theme.

Import each file directly, with the file extension, for example `@components/App.tsx`. The project
has no barrel files. Use Tailwind classes for styles.

The project makes a static application. It has no server and no router.

**CAUTION: Do not put a secret in the source code or in a `VITE_*` variable. Vite puts these values
in the files that the browser gets.**

## Tests

Use the first test type in this table that can find the error:

| File name        | Environment                  | Use                                                |
| ---------------- | ---------------------------- | -------------------------------------------------- |
| `*.test.ts`      | Node                         | Logic that does not use the DOM                    |
| `*.test.tsx`     | Chromium                     | Components and hooks                               |
| `tests/*.e2e.ts` | Production build in Chromium | Styles, assets, console errors, and user workflows |

Put each Vitest test adjacent to the code that it examines. Vitest shows an error for a test that
has no assertions.

When a test must wait for a timer, use `vi.useFakeTimers()` and `vi.advanceTimersByTime()`. Refer to
`src/components/App.test.tsx` for an example.

## Lint rules

The `anti-slop` rules are in `tools/oxlint/anti-slop`. That code comes from a different project. Do
not change it.

These rules reject code that does not keep type information. When a rule shows an error, correct the
cause of the error:

- For `unknown` types and `typeof` checks, validate the data where it goes into the application. Use
  a Standard Schema library, for example Valibot. Then, use the validated type in all other code.
- For `as` assertions, remove the assertion. If the assertion is necessary, write a `// SAFETY:`
  comment above it. The comment must show that the assertion is correct.
- For `vi.mock` and other module mocks, give the dependency to the function as a parameter. As an
  alternative, write an end-to-end test.

Do not disable a rule or a test to remove an error. Do not make the options in the `tsconfig` files
less strict. If a rule is incorrect for this project, tell the user. The user makes the decision.

## Agent skills

The project contains no agent skills.

**CAUTION: Get approval from the user before you install or update a skill. Some public skills
contain malware.**

1. Tell the user the name of the source repository.
2. After the installation, show the full diff to the user.
3. Do not commit the diff before the user gives approval.
