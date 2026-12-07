export type TemplateName = "vanilla" | "tailwind" | "multipage";

export const AVAILABLE_TEMPLATES: readonly TemplateName[] = [
  "vanilla",
  "tailwind",
  "multipage",
] as const;

export interface ScaffoldOptions {
  targetDir: string;
  projectName: string;
  template: TemplateName;
  initGit?: boolean;
  silent?: boolean;
}

export interface ScaffoldResult {
  rootDir: string;
  template: TemplateName;
  createdFiles: string[];
  skippedFiles: string[];
  gitInitialized: boolean;
}
