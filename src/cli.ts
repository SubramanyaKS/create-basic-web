import { basename, resolve } from "node:path";
import { createInterface } from "node:readline/promises";
import { parseArgs } from "node:util";
import pc from "picocolors";
import { scaffoldProject } from "./scaffold.js";
import { AVAILABLE_TEMPLATES, type TemplateName } from "./types.js";

const VERSION = "1.1.0";

const HELP_TEXT = `
${pc.bold(pc.cyan("create-basic-web"))} v${VERSION} — Scaffold a static web project in seconds

${pc.bold("Usage:")}
  npx create-basic-web [project-name] [options]
  npm create basic-web [project-name] [-- options]

${pc.bold("Options:")}
  -t, --template <name>   Starter template: vanilla | tailwind | multipage (default: vanilla)
  -y, --yes               Skip interactive prompts and use defaults
      --git               Initialize a git repository
  -v, --version           Show version
  -h, --help              Show this help message
`;

function isValidTemplate(value: string): value is TemplateName {
  return (AVAILABLE_TEMPLATES as readonly string[]).includes(value);
}

async function promptInteractive(
  defaultName: string,
  defaultTemplate: TemplateName
): Promise<{ folderName: string; template: TemplateName }> {
  const rl = createInterface({ input: process.stdin, output: process.stdout });
  try {
    const rawName = (await rl.question(`Project folder name (${defaultName}): `)).trim();
    const folderName = rawName || defaultName;

    const rawTemplate = (
      await rl.question(`Template [vanilla, tailwind, multipage] (${defaultTemplate}): `)
    )
      .trim()
      .toLowerCase();

    const template = rawTemplate
      ? isValidTemplate(rawTemplate)
        ? rawTemplate
        : defaultTemplate
      : defaultTemplate;

    return { folderName, template };
  } finally {
    rl.close();
  }
}

export async function runCli(
  argv: string[] = process.argv.slice(2),
  cwd: string = process.cwd()
): Promise<number> {
  let values: Record<string, string | boolean | undefined>;
  let positionals: string[];

  try {
    const parsed = parseArgs({
      args: argv,
      allowPositionals: true,
      options: {
        template: { type: "string", short: "t" },
        yes: { type: "boolean", short: "y", default: false },
        git: { type: "boolean", default: false },
        version: { type: "boolean", short: "v", default: false },
        help: { type: "boolean", short: "h", default: false },
      },
      strict: true,
    });
    values = parsed.values;
    positionals = parsed.positionals;
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    console.error(pc.red(`Error: ${msg}`));
    console.error(pc.dim("Run `create-basic-web --help` for usage."));
    return 1;
  }

  if (values.help) {
    console.log(HELP_TEXT);
    return 0;
  }

  if (values.version) {
    console.log(VERSION);
    return 0;
  }

  const templateArg = typeof values.template === "string" ? values.template.toLowerCase() : undefined;
  if (templateArg && !isValidTemplate(templateArg)) {
    console.error(
      pc.red(
        `Error: Unknown template "${templateArg}". Available: ${AVAILABLE_TEMPLATES.join(", ")}`
      )
    );
    return 1;
  }

  let folderName = positionals[0]?.trim();
  let template: TemplateName = (templateArg as TemplateName | undefined) ?? "vanilla";

  if (!folderName) {
    if (values.yes) {
      folderName = "my-web-app";
    } else {
      const answers = await promptInteractive("my-web-app", template);
      folderName = answers.folderName;
      if (!templateArg) template = answers.template;
    }
  }

  const targetDir = resolve(cwd, folderName);
  const projectName = basename(targetDir);

  scaffoldProject({
    targetDir,
    projectName,
    template,
    initGit: Boolean(values.git),
  });

  console.log(
    pc.cyan(`\nDone! (${template} template) Next steps:\n  cd ${folderName}\n`)
  );
  return 0;
}

const isDirectExecution =
  process.argv[1] &&
  (process.argv[1].endsWith("cli.js") || process.argv[1].endsWith("create-basic-web"));

if (isDirectExecution) {
  runCli().then((code) => {
    process.exitCode = code;
  });
}
