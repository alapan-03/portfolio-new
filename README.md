# Alapan Portfolio

Personal developer portfolio with the FlowPop product, privacy, terms, and support pages.

## Requirements

- Node.js 26.x
- npm

Dependency lifecycle scripts are disabled by the project `.npmrc`. Do not bypass that restriction unless a dependency has been reviewed and explicitly requires a lifecycle script.

## Development

```sh
npm ci
npm run dev
```

Vite serves the site at the URL printed in the terminal.

## Tests

```sh
npm test
```

Use `npm run test:watch` for interactive local test development.

## Production build

```sh
npm run build
npm run preview
```

The production output is written to `dist/`. Netlify builds that directory and preserves direct navigation to the FlowPop application routes while serving `app-ads.txt` as a root-level static file.
