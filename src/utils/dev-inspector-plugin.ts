import type { Plugin } from "vite";
import { loadEnv } from "vite";
import path from "node:path";
import { openInEditor } from "./open-in-editor";

// Inject data-inspector-* attrs into HTML element opening tags (lowercase tags only).
// Component tags (uppercase) are intentionally skipped to avoid TypeScript prop errors.
// The inspector walks up the DOM tree to find the nearest ancestor with these attrs.
function injectInspectorAttrs(code: string, relativePath: string): string {
  const filePath = relativePath.replace(/\\/g, "/");
  const lines = code.split("\n");

  for (let i = 0; i < lines.length; i++) {
    lines[i] = lines[i].replace(
      /(?<![a-zA-Z0-9_$])(<[a-z][a-zA-Z0-9-]*)([\s>/]|$)/g,
      (_, tag, after, offset) =>
        `${tag} data-inspector-line="${i + 1}" data-inspector-column="${
          offset + 1
        }" data-inspector-relative-path="${filePath}"${after}`
    );
  }

  return lines.join("\n");
}

export function inspectorPlugin(): Plugin {
  let projectRoot = "";
  let reactEditor: string | undefined;

  return {
    name: "dev-inspector",
    enforce: "pre",
    apply: "serve", // dev only — excluded from production build

    configResolved(config) {
      projectRoot = config.root;
      // loadEnv with empty prefix reads ALL vars from .env.local (not just VITE_*)
      const env = loadEnv(config.mode, config.root, "");
      reactEditor = env.REACT_EDITOR || undefined;
    },

    // POST /__open-in-editor → spawn editor at the given file/line/column
    configureServer(server) {
      server.middlewares.use("/__open-in-editor", (req, res, next) => {
        if (req.method !== "POST") return next();

        let body = "";
        req.on("data", (chunk) => { body += chunk; });
        req.on("end", () => {
          try {
            const { relativePath, lineNumber, columnNumber } = JSON.parse(body);
            console.log(`[dev-inspector] open: ${relativePath}:${lineNumber}:${columnNumber} (editor=${reactEditor ?? "auto"})`);
            const absolutePath = path.resolve(projectRoot, relativePath);
            openInEditor(absolutePath, {
              line: Number(lineNumber) || 1,
              column: Number(columnNumber) || 1,
              editor: reactEditor,
            });
            res.setHeader("Content-Type", "application/json");
            res.end(JSON.stringify({ ok: true }));
          } catch (err) {
            res.statusCode = 400;
            res.end(JSON.stringify({ ok: false, error: String(err) }));
          }
        });
      });
    },

    transform(code, id) {
      if (!/\.(tsx|jsx)$/.test(id)) return;
      if (id.includes("node_modules")) return;

      const relativePath = path.relative(projectRoot, id);
      return { code: injectInspectorAttrs(code, relativePath), map: null };
    },
  };
}
