import { cpSync, mkdirSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";

const require = createRequire(import.meta.url);

// Next 16.3.1 resolves the installed WASM package as a filesystem path.
// Populate its explicit fallback directory so it can load the package on Windows.
if (process.platform === "win32") {
  const nextDir = dirname(require.resolve("next/package.json"));
  const wasmDir = dirname(require.resolve("@next/swc-wasm-nodejs/package.json"));
  const fallbackDir = join(nextDir, "wasm", "@next", "swc-wasm-nodejs");
  mkdirSync(fallbackDir, { recursive: true });
  cpSync(wasmDir, fallbackDir, { recursive: true });
}
