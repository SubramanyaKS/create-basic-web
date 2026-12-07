# create-basic-web

[![npm version](https://img.shields.io/npm/v/create-basic-web.svg)](https://www.npmjs.com/package/create-basic-web)
[![npm downloads](https://img.shields.io/npm/dm/create-basic-web.svg)](https://www.npmjs.com/package/create-basic-web)
[![CI](https://github.com/SubramanyaKS/create-basic-web/actions/workflows/ci.yml/badge.svg)](https://github.com/SubramanyaKS/create-basic-web/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](./LICENSE)

A fast, zero-bloat CLI to scaffold static web projects (`vanilla`, `tailwind`, or `multipage`) in seconds.

## Features

- ⚡ **Ultra-lightweight:** Only 1 tiny runtime dependency (`picocolors`) for near-instant `npx` runs.
- 🎨 **3 Built-in Templates:** `vanilla` (HTML/CSS/JS), `tailwind` (Tailwind CSS CDN landing starter), and `multipage` (`index.html`, `about.html`, `contact.html`).
- 🛡️ **Safe by Default:** Never overwrites existing files.
- 🔧 **Developer Friendly:** Supports `-y/--yes`, `-t/--template`, and `--git` to auto-initialize git.

## Usage

```bash
# Default vanilla HTML/CSS/JS template
npx create-basic-web my-project

# Tailwind CSS starter
npx create-basic-web my-landing --template tailwind

# Multi-page site + git init
npx create-basic-web my-site --template multipage --git

# Interactive prompt
npx create-basic-web

# Skip all prompts with defaults
npx create-basic-web --yes
```

## CLI Options

| Flag | Description | Default |
| :--- | :--- | :--- |
| `[project-name]` | Target folder name | interactive / `my-web-app` with `-y` |
| `-t, --template <name>` | `vanilla`, `tailwind`, or `multipage` | `vanilla` |
| `-y, --yes` | Skip prompts and use defaults | `false` |
| `--git` | Run `git init` in the scaffolded folder | `false` |
| `-v, --version` | Show CLI version | — |
| `-h, --help` | Show help message | — |

## Contribution

Contributions are welcome! Please follow our [Contribution Guidelines](https://github.com/SubramanyaKS/create-basic-web/blob/main/CONTRIBUTING.md).

## Author

[Subramanya KS](https://github.com/SubramanyaKS)

## License

MIT — see [LICENSE](./LICENSE) for details.
