import { existsSync, writeFileSync, mkdirSync } from 'node:fs';
import { join, resolve } from 'node:path';
import inquirer from "inquirer";
import chalk from "chalk";


/**
 * Creates a file with the specified content in the given folder path file.
 *
 * @param folderPath - The path of the folder where the file should be created.
 * @param filename - The name of the file to create.
 * @param filecontent - The content to write into the file (default: "Hello World").
 */

export const createFolderFile = (
    folderPath: string | null,
    filename: string,
    filecontent?: string
  ): void => {
    if (!folderPath) {
      folderPath = process.cwd();
    }
  
    const filePath = join(folderPath, filename);
  
    if (!existsSync(filePath)) {
      if (!filecontent) {
        filecontent = "Hello World";
      }
  
      writeFileSync(filePath, filecontent);
      console.log(
        chalk.green(`✔ File "${filename}" created successfully in "${folderPath}".`)
      );
    } else {
      console.log(chalk.yellow(`⚠ File "${filename}" already exists.`));
    }
  };

/**
 * Creates a file with the specified content in the given folder path.
 *
 * @param folderPath - The path of the folder where the file should be created.
 * @param folderName - The name of the folder needs to create
 * @param filename - The name of the file to create.
 * @param filecontent - The content to write into the file (default: "Hello World").
 */


  export const createMainFolder = (folderPath: string | null, folderName: string, filename?: string | undefined, filecontent?: string | undefined) => {
    if (folderPath == null || folderPath == '') {
      folderPath = process.cwd();
    }
    folderPath = join(folderPath, folderName);
    if (existsSync(folderPath)) {
      if (filename) {
        createFolderFile(folderPath, filename, filecontent);
      }
      console.log(chalk.yellow(`⚠ Folder "${folderName}" already exists.`));
    } else {
      mkdirSync(folderPath);
      console.log(chalk.green(`✔ Folder "${folderName}" created successfully.`));
      if (filename) {
        createFolderFile(folderPath, filename, filecontent);
      }
    }
  }

  export const sanitizeFolderName = (folderName: string) => {
    const trimmed = folderName.trim();
    if (trimmed === '') throw new Error('Folder name cannot be empty');
    // disallow path separators and parent traversal
    if (/[/\\]/.test(trimmed) || trimmed.includes('..')) throw new Error('Folder name must not contain path separators or ".."');
    // keep simple allowlist: alphanum, hyphen, underscore
    if (!/^[a-zA-Z0-9_-]+$/.test(trimmed)) throw new Error('Folder name contains invalid characters. Use letters, numbers, "-" or "_" only.');
    // resolve and ensure inside cwd
    const target = resolve(process.cwd(), trimmed);
    if (!target.startsWith(resolve(process.cwd()))) throw new Error('Invalid folder name');
    return trimmed;
  };

  export const createProject = async (): Promise<{ folderName: string }> => {
    try {
      const answers = await inquirer.prompt([
        {
          type: "input",
          name: "folderName",
          message: "Enter the folder name:",
          default: "my-app",
          validate: (input: string) => (input.trim() == "" ?  "Folder name cannot be empty.":true),
        },
      ]);
      return answers as { folderName: string };
    } catch (error: unknown) {
      if (error instanceof Error) {
        console.error(chalk.red("Error: "), error.message);
      } else {
        console.error(chalk.red("An unexpected error occurred."));
      }
      throw error;
    }
  };