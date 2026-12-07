# Changelog

All notable changes to `create-basic-web` will be documented in this file.

## [1.1.0] - 2026-12-04

### Added
- **3 built-in starter templates** via `-t, --template`:
  - `vanilla` — Semantic HTML5, clean CSS reset, JS entry, and `assets/{images,fonts}`
  - `tailwind` — Ready-to-edit Tailwind CSS CDN landing page starter
  - `multipage` — Multi-page starter (`index.html`, `about.html`, `contact.html`) with shared navigation, CSS, and JS
- Direct positional project name support (`npx create-basic-web my-project`).
- New CLI flags: `-y, --yes` (skip prompts with defaults), `--git` (auto-initialize git repository), `-v, --version`, and `-h, --help`.
- Vitest end-to-end test suite (`tests/cli.test.ts`) and GitHub Actions CI workflow (`.github/workflows/ci.yml`).

### Changed
- Replaced `inquirer` and `chalk` (42 transitive packages) with Node's built-in `parseArgs`, `node:readline/promises`, and `picocolors` (**1 tiny runtime dependency**, 5.5 kB packed tarball).
- Migrated build to `tsup` (`dist/cli.js`) with explicit `"files"` field in `package.json` and TypeScript `NodeNext` config.
- Updated `README.md` with badges, templates, and CLI options table.

### Fixed
- Fixed broken CSS reset typo (`height:1005;`) and full-screen `*` rule in generated stylesheet.
- Fixed spurious `Folder already exists` and `File "undefined" already exists` console warnings during scaffolding.
- Fixed Node ESM relative import resolution issues.

## [1.0.0]

### Added
- Initial release of `create-basic-web` CLI tool to scaffold a basic HTML, CSS, and JavaScript folder structure.
