#!/usr/bin/env node

import { basename, resolve } from "path";
import chalk from "chalk";
import {
  csscontent,
  getHtmlContent,
  getReadmeContent,
  gitignorecontent,
  jscontent,
} from "./content.js";
import { createFolder, createFolderFile, createProject } from "./file.js";

const printHelp = (): void => {
  console.log(`
${chalk.bold("create-basic-web")} — Scaffold a basic HTML/CSS/JS web project

${chalk.bold("Usage:")}
  npx create-basic-web [project-name]
  npm create basic-web [project-name]

${chalk.bold("Options:")}
  -h, --help    Show this help message
`);
};

const main = async (): Promise<void> => {
  try {
    const arg = process.argv[2];

    if (arg === "-h" || arg === "--help") {
      printHelp();
      return;
    }

    let folderName = arg?.trim();

    if (!folderName) {
      const answers = await createProject();
      if (!answers) {
        throw new Error("Failed to get project details.");
      }
      folderName = answers.folderName;
    }

    const rootDir = resolve(process.cwd(), folderName);
    const projectName = basename(rootDir);

    // Create folder structure
    createFolder(rootDir, true);
    createFolder(resolve(rootDir, "css"));
    createFolder(resolve(rootDir, "js"));
    createFolder(resolve(rootDir, "assets", "images"));
    createFolder(resolve(rootDir, "assets", "fonts"));

    // Create files
    createFolderFile(rootDir, "index.html", getHtmlContent(projectName));
    createFolderFile(rootDir, ".gitignore", gitignorecontent);
    createFolderFile(rootDir, "README.md", getReadmeContent(projectName));
    createFolderFile(resolve(rootDir, "css"), "style.css", csscontent);
    createFolderFile(resolve(rootDir, "js"), "script.js", jscontent);

    console.log(chalk.cyan(`\nDone! Next steps:\n  cd ${folderName}\n`));
  } catch (error: unknown) {
    if (error instanceof Error) {
      console.error(chalk.red("Error:"), error.message);
    } else {
      console.error(chalk.red("An unexpected error occurred."));
    }
    process.exitCode = 1;
  }
};

main();