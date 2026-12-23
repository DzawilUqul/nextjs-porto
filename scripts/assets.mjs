// Lists the pictures in public/assets for the admin's picture chooser.
// Runs before `dev` and `build`.
import { readdirSync, writeFileSync } from "node:fs";
import { join, relative, sep } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const dir = join(root, "public", "assets");

const files = readdirSync(dir, { recursive: true, withFileTypes: true })
  .filter((f) => f.isFile() && /\.(png|jpe?g|webp|avif)$/i.test(f.name))
  .map((f) => "/assets/" + relative(dir, join(f.parentPath ?? f.path, f.name)).split(sep).join("/"))
  .sort();

writeFileSync(join(root, "src", "data", "assets.json"), JSON.stringify(files, null, 2) + "\n");
