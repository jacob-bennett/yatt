# Yet another TypeScript template

An opinionated, minimal, modern TypeScript starter template.

## Features

- Reduce supply chain risk with a `.npmrc` preconfigured with `ignore-scripts` and `min-release-age` enabled
- [Run TypeScript](https://nodejs.org/learn/typescript/run-natively) directly in Node.js using native type stripping (`erasableSyntaxOnly` enabled to enforce compatibility)
- Test without extra tooling using the [built-in Node.js test runner](https://nodejs.org/api/test.html) (Node.js 20+)
- ESLint & Prettier preconfigured
- Husky pre-commit configured to lint, format & test
- Strict type checking on run and test
- Pinned dependencies to reduce supply chain risk

## Setup

Due to `ignore-scripts` being enabled in the project `.npmrc`, you'll need to run `npm run prepare` manually to enable Husky.

## Contact

If you'd like to suggest a feature, report an issue or ask a question, feel free to [raise an issue](https://github.com/jacob-bennett/yatt/issues/new).
