export const getHtmlContent = (projectName = "My Web App"): string => `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <link rel="stylesheet" href="css/style.css">
  <title>${projectName}</title>
</head>
<body>
  <h1>Welcome to ${projectName}</h1>
  <p>This project was scaffolded with create-basic-web.</p>
  <script src="js/script.js"></script>
</body>
</html>
`;

export const getReadmeContent = (projectName = "My Web App"): string => `# ${projectName}

This project was created using the **create-basic-web** CLI tool.

## Structure

- \`index.html\` — Main HTML entry point
- \`css/style.css\` — Stylesheet
- \`js/script.js\` — JavaScript entry point
- \`assets/images\` & \`assets/fonts\` — Static assets

## Getting Started

Open \`index.html\` in your browser or serve the folder with any static server.
`;

export const htmlContent: string = getHtmlContent();
export const readmecontent: string = getReadmeContent();

export const gitignorecontent: string = `node_modules
.env
.DS_Store
`;

export const csscontent: string = `*,
*::before,
*::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

body {
  font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  line-height: 1.6;
  padding: 2rem;
}
`;

export const jscontent: string = `console.log("Hello world");\n`;