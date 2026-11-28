// Turns source photos in images-src/ into responsive WebP files in public/images/
// and writes a manifest with dimensions and a tiny blurred placeholder for each.
// Run with: npm run images
import { readdir, mkdir, writeFile, stat } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const root = path.resolve(import.meta.dirname, "..");
const srcDir = path.join(root, "images-src");
const outDir = path.join(root, "public", "images");
const manifestPath = path.join(root, "src", "content", "images.json");

const WIDTHS = [400, 640, 960, 1280, 1920];
const QUALITY = 78;

const exists = async (p) => !!(await stat(p).catch(() => null));

await mkdir(outDir, { recursive: true });
const files = (await readdir(srcDir)).filter((f) => /\.(jpe?g|png|webp)$/i.test(f)).sort();
const manifest = {};

for (const file of files) {
  const name = file.replace(/\.[^.]+$/, "");
  const input = path.join(srcDir, file);
  const meta = await sharp(input).metadata();
  const widths = WIDTHS.filter((w) => w <= meta.width);
  if (!widths.length) widths.push(meta.width);

  for (const w of widths) {
    const out = path.join(outDir, `${name}-${w}.webp`);
    if (await exists(out)) continue;
    await sharp(input).resize({ width: w }).webp({ quality: QUALITY, effort: 6 }).toFile(out);
  }

  const blur = await sharp(input).resize({ width: 16 }).webp({ quality: 40 }).toBuffer();
  manifest[name] = {
    width: meta.width,
    height: meta.height,
    widths,
    blur: `data:image/webp;base64,${blur.toString("base64")}`,
  };
  console.log(`${name}: ${widths.join(", ")}`);
}

await writeFile(manifestPath, JSON.stringify(manifest, null, 2) + "\n");
console.log(`Wrote ${Object.keys(manifest).length} entries to src/content/images.json`);
