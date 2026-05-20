# @frndly/mcp

A Next-like SDK for MCP servers and clients in TypeScript.

## Prerequisites

- Node.js (LTS)
- npm

## Getting Started

```bash
npm install
npm run build
```

## Scripts

| Command          | Description                                              |
| ---------------- | -------------------------------------------------------- |
| `npm run build`  | Compile TypeScript and path aliases (`tsc-alias`)        |
| `npm run check`  | Type- and audit- check via (`tsc --noEmit`)              |
| `npm run lint`   | ESLint + Prettier check on `src/`                        |
| `npm run format` | Auto-fix: Prettier + ESLint on `src/` and Markdown files |
| `npm run test`   | Lint (pretest hook), then run Vitest                     |
| `npm run clean`  | Remove ignored files                                     |
| `npm run update` | Update all dependencies and audit                        |

Run a single test file:

```bash
npm test pass.test.ts
```

## Project Structure

```
.claude/  # Landing for `claude` planning docs, skills, etc.
build/    # `npm pack` output (for )
dist/     # Compiled output (git-ignored)
docs/     # Human-readable documentation
src/      # TypeScript source
test/     # Unit tests
```

## Architecture

- **ESM-only** (`"type": "module"`) — imports require `.js` extensions in source
  even though files are `.ts`.
- Path alias `@frndly/mcp-file-system` maps to `./src` (configured in both
  `tsconfig.json` and `vitest.config.ts`).
- `tsc-alias` runs as a `postbuild` step to rewrite path aliases in compiled
  output.
- The package self-references via `"@frndly/mcp-file-system: "file:src"` in
  `devDependencies` for import testing.

## Tooling

- **TypeScript** — strict compilation via `@tsconfig/node-lts`
- **ESLint** — flat config (`eslint.config.mjs`) with `typescript-eslint`
  strict + stylistic presets
- **Prettier** — 80 char width, 2-space indent, trailing commas, semicolons
- **Vitest** — native ESM + TypeScript support; `@dotenvx/dotenvx` loaded for
  env var support

## Contributing

### Setup

1. Clone the repository:

   ```bash
   git clone git@bitbucket.org:frndlytm/mcp-file-system.git
   cd mcp-file-system
   npm install
   ```

2. Verify everything works:

   ```bash
   npm run build
   npm test
   ```

### Development Workflow

1. Create a feature branch from `main`:

   ```bash
   git checkout -b feature/my-change
   ```

2. Make your changes in `src/`.

3. Format and lint before committing:

   ```bash
   npm run format
   npm run lint
   ```

4. Run the full test suite:

   ```bash
   npm test
   ```

5. Push your branch and open a pull request against `main`.

### Code Style

- Follow the existing ESLint and Prettier configuration — run `npm run format`
  to auto-fix.
- Write tests for new functionality in `test/`.
- Keep imports using the `@frndly/mcp-file-system` path alias where appropriate.

## CI/CD Pipeline (Bitbucket Pipelines)

Every push triggers the default pipeline:

1. **Build** — `npm install` + `npm run build`
2. **Test** — `npm run lint` + `npm run test`

### Release Process

Releases are published to `npm` and triggered by version tags.

1. Ensure your branch is merged to `main` and all tests pass.

2. Bump the version (this runs tests automatically via the `preversion` hook):

   ```bash
   npm version patch   # 0.0.0 → 0.0.1
   npm version minor   # 0.0.0 → 0.1.0
   npm version major   # 0.0.0 → 1.0.0
   ```

   `npm version` automatically creates a git commit and a `v*` tag.

3. Push the commit and tag:

   ```bash
   git push origin main --follow-tags
   ```

4. The `v*` tag triggers the release pipeline:

   **Build** → **Test** → **Release** (`npm publish --registry $NPM_REGISTRY`)

The package is then available in the `npm`.

## License

ISC
