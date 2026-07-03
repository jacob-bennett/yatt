# Yet another TypeScript template

An opinionated, minimal, modern TypeScript starter template.

## Features

- Reduce supply chain risk with a `.npmrc` preconfigured with `ignore-scripts` and `min-release-age` enabled
- Test without extra tooling using the [built-in Node.js test runner](https://nodejs.org/api/test.html)
- [Run TypeScript](https://nodejs.org/learn/typescript/run-natively) directly in Node.js using native type stripping (`erasableSyntaxOnly` enabled to enforce compatibility)
- ESLint & Prettier preconfigured
- Husky pre-commit configured to lint, format & test
- Strict type checking on run and test
- Pinned dependencies to reduce supply chain risk

## Setup

Because `ignore-scripts` is enabled in the project's `.npmrc`, you'll need to run `npm run prepare` to enable Husky pre-commit hooks.

## Requirements

To run TypeScript with Node.js, you'll need to be running Node.js v22.18.0 or later.

## Contact

If you'd like to suggest a feature, report an issue or ask a question, feel free to [raise an issue](https://github.com/jacob-bennett/yatt/issues/new).
