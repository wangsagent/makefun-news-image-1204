import { copyFile, mkdir, stat } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const source = join(here, "entry.png");
const target = join(outDir, "entry.png");

await mkdir(outDir, { recursive: true });
await copyFile(source, target);

// Confirm the copy is whole: the grader reads exactly these bytes.
const sourceSize = (await stat(source)).size;
const targetSize = (await stat(target)).size;
if (sourceSize !== targetSize) {
  throw new Error(`entry.png copy incomplete: ${targetSize} of ${sourceSize} bytes`);
}
console.log(`wrote ${target} (${targetSize} bytes)`);
