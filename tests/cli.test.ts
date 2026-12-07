import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { runCli } from "../src/cli.js";

describe("create-basic-web CLI", () => {
  let tempDir: string;
  let logSpy: ReturnType<typeof vi.spyOn>;
  let errSpy: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    tempDir = mkdtempSync(join(tmpdir(), "create-basic-web-"));
    logSpy = vi.spyOn(console, "log").mockImplementation(() => {});
    errSpy = vi.spyOn(console, "error").mockImplementation(() => {});
  });

  afterEach(() => {
    logSpy.mockRestore();
    errSpy.mockRestore();
    rmSync(tempDir, { recursive: true, force: true });
  });

  it("scaffolds the default vanilla template", async () => {
    const code = await runCli(["my-site"], tempDir);
    expect(code).toBe(0);

    const root = join(tempDir, "my-site");
    expect(existsSync(join(root, "index.html"))).toBe(true);
    expect(existsSync(join(root, "css", "style.css"))).toBe(true);
    expect(existsSync(join(root, "js", "script.js"))).toBe(true);
    expect(existsSync(join(root, "assets", "images"))).toBe(true);
    expect(readFileSync(join(root, "index.html"), "utf-8")).toContain("<title>my-site</title>");
  });

  it("scaffolds the tailwind template with Tailwind CDN", async () => {
    const code = await runCli(["tw-app", "--template", "tailwind"], tempDir);
    expect(code).toBe(0);

    const html = readFileSync(join(tempDir, "tw-app", "index.html"), "utf-8");
    expect(html).toContain("https://cdn.tailwindcss.com");
  });

  it("scaffolds the multipage template with index, about, and contact pages", async () => {
    const code = await runCli(["multi-app", "-t", "multipage"], tempDir);
    expect(code).toBe(0);

    expect(existsSync(join(tempDir, "multi-app", "index.html"))).toBe(true);
    expect(existsSync(join(tempDir, "multi-app", "about.html"))).toBe(true);
    expect(existsSync(join(tempDir, "multi-app", "contact.html"))).toBe(true);
  });

  it("does not overwrite existing files", async () => {
    const root = join(tempDir, "safe-app");
    await runCli(["safe-app"], tempDir);
    writeFileSync(join(root, "index.html"), "CUSTOM_CONTENT", "utf-8");

    const code = await runCli(["safe-app"], tempDir);
    expect(code).toBe(0);
    expect(readFileSync(join(root, "index.html"), "utf-8")).toBe("CUSTOM_CONTENT");
  });

  it("supports --yes default folder name and rejects unknown templates", async () => {
    expect(await runCli(["--yes"], tempDir)).toBe(0);
    expect(existsSync(join(tempDir, "my-web-app", "index.html"))).toBe(true);

    expect(await runCli(["bad-app", "--template", "unknown"], tempDir)).toBe(1);
  });
});
