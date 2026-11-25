# create-basic-web

A CLI tool to scaffold a basic HTML, CSS, and JavaScript project structure with ease.

## Features

- Creates a clean HTML/CSS/JS folder structure (`index.html`, `css/style.css`, `js/script.js`, `assets/images`, `assets/fonts`)
- Supports both interactive prompts and direct CLI arguments (`npx create-basic-web my-project`)
- Safely skips existing files without overwriting your work

## Usage

### Run with `npx` (recommended)

```bash
npx create-basic-web my-project
```

Or run interactively without arguments:

```bash
npx create-basic-web
```

You can also use `npm create`:

```bash
npm create basic-web my-project
```

### Global installation (optional)

```bash
npm install -g create-basic-web
create-basic-web my-project
```

### Example Output

```text
✔ Created folder "my-project"
✔ Created folder "my-project\css"
✔ Created folder "my-project\js"
✔ Created folder "my-project\assets\images"
✔ Created folder "my-project\assets\fonts"
✔ Created file   "my-project\index.html"
✔ Created file   "my-project\.gitignore"
✔ Created file   "my-project\README.md"
✔ Created file   "my-project\css\style.css"
✔ Created file   "my-project\js\script.js"

Done! Next steps:
  cd my-project
```
after you checked my three package give me suggestion for next p
## Contribution

Contributions are welcome! Please follow our [Contribution Guidelines](https://github.com/SubramanyaKS/create-basic-web/blob/main/CONTRIBUTING.md).

## Author

[Subramanya KS](https://github.com/SubramanyaKS)

## License

This project is licensed under the MIT License - see the [LICENSE](./LICENSE) file for details.