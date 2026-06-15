import { spawn } from "node:child_process";

interface OpenInEditorOptions {
  line?: number;
  column?: number;
  editor?: string;
}

// Fallback priority when REACT_EDITOR env is not set
const FALLBACK_EDITORS = ["cursor", "windsurf", "code", "antigravity", "subl"];

function buildArgs(editor: string, file: string, line: number, col: number): string[] {
  // subl and antigravity use positional file:line:col syntax
  if (editor === "subl") {
    return [`${file}:${line}:${col}`];
  }
  // cursor, windsurf, vscode/code all accept --goto flag
  return ["--goto", `${file}:${line}:${col}`];
}

export function openInEditor(filePath: string, options: OpenInEditorOptions = {}): void {
  const { line = 1, column = 1 } = options;
  const editor = options.editor ?? process.env.REACT_EDITOR ?? FALLBACK_EDITORS[0];
  const args = buildArgs(editor, filePath, line, column);

  console.log(`[dev-inspector] spawn: ${editor} ${args.join(" ")}`);
  const child = spawn(editor, args, { detached: true, stdio: "ignore" });
  child.on("error", (err) => console.error(`[dev-inspector] spawn error:`, err.message));
  child.unref();
}
