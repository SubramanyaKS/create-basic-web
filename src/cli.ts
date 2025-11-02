#!/usr/bin/env node

import chalk from "chalk";
import { csscontent, gitignorecontent, htmlContent, jscontent, readmecontent } from './content';
import { createProject, createMainFolder, sanitizeFolderName } from './file';


// Main function to run the CLI app
const main = async() => {
  try {
    console.log('Running CLI App...');
  const answers = await createProject();
  const { folderName } = answers;
  // sanitize user input to prevent path traversal or invalid names
  const safeName = sanitizeFolderName(folderName);
     // Create folders and add files
  createMainFolder('', safeName, "index.html", htmlContent);
  createMainFolder(``, safeName, ".gitignore", gitignorecontent);
  createMainFolder('', safeName, "README.md", readmecontent)
  createMainFolder(safeName, 'css', 'style.css', csscontent);
  createMainFolder(safeName, 'js', 'script.js', jscontent);
  createMainFolder(safeName, 'assets');
  createMainFolder(`${safeName}/assets`, 'images');
  createMainFolder(`${safeName}/assets`, 'fonts');

  console.log('All tasks completed!');
    
  } catch (error:unknown) {
    if (error instanceof Error) {
      console.error(chalk.red("Error: "), error.message);
    } else {
      console.error(chalk.red("An unexpected error occurred."));
    }
  }
  
};

main();