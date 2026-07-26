import { mkdir, readFile, writeFile, copyFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.dirname(fileURLToPath(import.meta.url));
const dist = path.join(root, "dist");
const esm = await readFile(path.join(root, "src/index.js"), "utf8");

const cjs = `${esm
  .replace(/^export class ResentError/m, "class ResentError")
  .replace(/^export class Resent/m, "class Resent")
  .replace(/^export default Resent;\s*$/m, "")}

module.exports = { Resent, ResentError };
module.exports.Resent = Resent;
module.exports.ResentError = ResentError;
module.exports.default = Resent;
`;

await mkdir(dist, { recursive: true });
await writeFile(path.join(dist, "index.js"), esm);
await writeFile(path.join(dist, "index.cjs"), cjs);
await copyFile(path.join(root, "src/index.d.ts"), path.join(dist, "index.d.ts"));
console.log("built dist/");
