import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import pc from "picocolors";
import { getTemplateFiles } from "./templates.js";
import type { ScaffoldOptions, ScaffoldResult } from "./types.js";

export function scaffoldProject(options: ScaffoldOptions): ScaffoldResult {
  const rootDir = resolve(options.targetDir);
  const { dirs, files } = getTemplateFiles(options.template, options.projectName);
  const createdFiles: string[] = [];
  const skippedFiles: string[] = [];

  const log = (msg: string) => {
    if (!options.silent) console.log(msg);
  };

  if (!existsSync(rootDir)) {
    mkdirSync(rootDir, { recursive: true });
    log(pc.green(`✔ Created folder "${relative(process.cwd(), rootDir) || "."}"`));
  }

  for (const dir of dirs) {
    mkdirSync(join(rootDir, dir), { recursive: true });
  }

  for (const [relFile, content] of Object.entries(files)) {
    const fullPath = join(rootDir, relFile);
    const display = relative(process.cwd(), fullPath) || relFile;

    if (existsSync(fullPath)) {
      skippedFiles.push(relFile);
      log(pc.yellow(`⚠ Skipped file   "${display}" (already exists)`));
    } else {
      mkdirSync(dirname(fullPath), { recursive: true });
      writeFileSync(fullPath, content, "utf-8");
      createdFiles.push(relFile);
      log(pc.green(`✔ Created file   "${display}"`));
    }
  }

  let gitInitialized = false;
  if (options.initGit) {
    try {
      execFileSync("git", ["init"], { cwd: rootDir, stdio: "ignore" });
      gitInitialized = true;
      log(pc.green("✔ Initialized git repository"));
    } catch {
      log(pc.yellow("⚠ Could not initialize git repository (is git installed?)"));
    }
  }

  return {
    rootDir,
    template: options.template,
    createdFiles,
    skippedFiles,
    gitInitialized,
  };
}
