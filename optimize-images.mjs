import sharp from "sharp";
import fs from "node:fs/promises";
import path from "node:path";

const inputDir = "public/images";
const outputDir = "public/images-optimized";

await fs.mkdir(outputDir, { recursive: true });

const files = (await fs.readdir(inputDir))
  .filter(file => file.toLowerCase().endsWith(".png"));

for (const file of files) {
  const input = path.join(inputDir, file);
  const output = path.join(
    outputDir,
    `${path.parse(file).name}.webp`
  );

  await sharp(input)
    .webp({ quality: 82, effort: 6 })
    .toFile(output);

  const originalSize = (await fs.stat(input)).size / 1024;
  const optimizedSize = (await fs.stat(output)).size / 1024;

  console.log(
    `${file}: ${originalSize.toFixed(2)} KB -> ${optimizedSize.toFixed(2)} KB`
  );
}

console.log("\nImage optimisation completed.");
