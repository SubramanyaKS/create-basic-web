import { existsSync, writeFileSync, mkdirSync } from "fs";
import { join, relative } from "path";
import inquirer from "inquirer";
import chalk from "chalk";

/**
 * Ensures a folder exists, creating it recursively if needed.
 */
export const createFolder = (folderPath: string, logIfExists = false): void => {
  const displayPath = relative(process.cwd(), folderPath) || ".";

  if (!existsSync(folderPath)) {
    mkdirSync(folderPath, { recursive: true });
    console.log(chalk.green(`✔ Created folder "${displayPath}"`));
  } else if (logIfExists) {
    console.log(chalk.yellow(`⚠ Folder "${displayPath}" already exists.`));
  }
};

/**
 * Creates a file with the specified content in the given folder path.
 */
export const createFolderFile = (
  folderPath: string | null,
  filename: string,
  filecontent = ""
): void => {
  const targetDir = folderPath || process.cwd();
  const filePath = join(targetDir, filename);
  const displayPath = relative(process.cwd(), filePath) || filename;

  if (!existsSync(filePath)) {
    mkdirSync(targetDir, { recursive: true });
    writeFileSync(filePath, filecontent, "utf-8");
    console.log(chalk.green(`✔ Created file   "${displayPath}"`));
  } else {
    console.log(chalk.yellow(`⚠ Skipped file   "${displayPath}" (already exists)`));
  }
};

/**
 * Prompts the user for folder name input.
 */
export const createProject = async (): Promise<{ folderName: string } | undefined> => {
  const answers = await inquirer.prompt([
    {
      type: "input",
      name: "folderName",
      message: "Enter the project folder name:",
      default: "my-app",
      validate: (input: string) =>
        input.trim() !== "" ? true : "Folder name cannot be empty.",
    },
  ]);
  return { folderName: answers.folderName.trim() };
};
