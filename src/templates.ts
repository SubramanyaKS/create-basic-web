import type { TemplateName } from "./types.js";

const GITIGNORE = `node_modules/
.env
.DS_Store
`;

const BASE_CSS = `*,
*::before,
*::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

body {
  font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  line-height: 1.6;
  color: #0f172a;
  background: #f8fafc;
  padding: 2rem;
}

header nav {
  display: flex;
  gap: 1.25rem;
  margin-bottom: 2rem;
  padding-bottom: 0.75rem;
  border-bottom: 1px solid #e2e8f0;
}

header nav a {
  color: #2563eb;
  text-decoration: none;
  font-weight: 600;
}

main {
  max-width: 720px;
}

h1 {
  margin-bottom: 0.75rem;
}
`;

const BASE_JS = `console.log("Ready!");\n`;

function getReadme(projectName: string, template: TemplateName): string {
  return `# ${projectName}

Scaffolded with **create-basic-web** using the \`${template}\` template.

## Getting Started

Open \`index.html\` in your browser or serve the directory with any static server:

\`\`\`bash
npx serve .
\`\`\`
`;
}

function getVanillaFiles(projectName: string): Record<string, string> {
  return {
    "index.html": `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <link rel="stylesheet" href="css/style.css">
  <title>${projectName}</title>
</head>
<body>
  <main>
    <h1>Welcome to ${projectName}</h1>
    <p>This project was scaffolded with <strong>create-basic-web</strong>.</p>
  </main>
  <script src="js/script.js"></script>
</body>
</html>
`,
    "css/style.css": BASE_CSS,
    "js/script.js": BASE_JS,
    ".gitignore": GITIGNORE,
    "README.md": getReadme(projectName, "vanilla"),
  };
}

function getTailwindFiles(projectName: string): Record<string, string> {
  return {
    "index.html": `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <script src="https://cdn.tailwindcss.com"></script>
  <title>${projectName}</title>
</head>
<body class="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center p-6">
  <main class="max-w-xl text-center space-y-4">
    <span class="inline-block px-3 py-1 text-xs font-semibold rounded-full bg-indigo-500/20 text-indigo-300">
      Tailwind Starter
    </span>
    <h1 class="text-4xl font-bold tracking-tight">${projectName}</h1>
    <p class="text-slate-400">
      Edit <code class="text-indigo-300">index.html</code> and <code class="text-indigo-300">js/script.js</code> to start building.
    </p>
  </main>
  <script src="js/script.js"></script>
</body>
</html>
`,
    "js/script.js": BASE_JS,
    ".gitignore": GITIGNORE,
    "README.md": getReadme(projectName, "tailwind"),
  };
}

function getMultipageFiles(projectName: string): Record<string, string> {
  const nav = `<header>
    <nav>
      <a href="index.html">Home</a>
      <a href="about.html">About</a>
      <a href="contact.html">Contact</a>
    </nav>
  </header>`;

  const wrapPage = (title: string, heading: string, body: string) => `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <link rel="stylesheet" href="css/style.css">
  <title>${title} — ${projectName}</title>
</head>
<body>
  ${nav}
  <main>
    <h1>${heading}</h1>
    <p>${body}</p>
  </main>
  <script src="js/script.js"></script>
</body>
</html>
`;

  return {
    "index.html": wrapPage("Home", `Welcome to ${projectName}`, "This is your home page."),
    "about.html": wrapPage("About", "About", `Learn more about ${projectName}.`),
    "contact.html": wrapPage("Contact", "Contact", "Get in touch with us."),
    "css/style.css": BASE_CSS,
    "js/script.js": BASE_JS,
    ".gitignore": GITIGNORE,
    "README.md": getReadme(projectName, "multipage"),
  };
}

export function getTemplateFiles(
  template: TemplateName,
  projectName: string
): { dirs: string[]; files: Record<string, string> } {
  const commonDirs = ["assets/images", "assets/fonts"];

  if (template === "tailwind") {
    return {
      dirs: ["js", ...commonDirs],
      files: getTailwindFiles(projectName),
    };
  }

  if (template === "multipage") {
    return {
      dirs: ["css", "js", ...commonDirs],
      files: getMultipageFiles(projectName),
    };
  }

  return {
    dirs: ["css", "js", ...commonDirs],
    files: getVanillaFiles(projectName),
  };
}
