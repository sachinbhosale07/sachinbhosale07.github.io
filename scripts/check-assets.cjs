const fs = require("node:fs/promises");
const path = require("node:path");
const sharp = require("sharp");
const states = require("../src/portrait/manifest.json");
const root = path.resolve(__dirname, "..", "public");
async function main() {
  const errors = [],
    warnings = [];
  let bytes = 0;
  if (states.length !== 59 || new Set(states).size !== 59)
    errors.push("Portrait manifest must contain 59 unique states.");
  for (const name of states) {
    const file = path.join(root, "portrait", name + ".webp");
    try {
      const [meta, stat] = await Promise.all([
        sharp(file).metadata(),
        fs.stat(file),
      ]);
      bytes += stat.size;
      if (meta.width !== 640 || meta.height !== 700 || !meta.hasAlpha)
        errors.push(name + ": wrong dimensions or missing transparency");
      const { data, info } = await sharp(file)
        .ensureAlpha()
        .raw()
        .toBuffer({ resolveWithObject: true });
      let filled = 0;
      for (let i = 3; i < data.length; i += info.channels)
        if (data[i] > 128) filled++;
      const coverage = filled / (info.width * info.height);
      if (coverage < 0.2 || coverage > 0.62)
        errors.push(
          name + ": suspicious alpha coverage " + coverage.toFixed(3),
        );
    } catch (error) {
      errors.push(name + ": " + error.message);
    }
  }
  for (const name of [
    "plugin-block",
    "search-orbit",
    "speed-bolt",
    "hosting-nodes",
    "dynamic-dates",
    "conference-nights",
  ]) {
    try {
      const file = path.join(root, "art", name + ".webp");
      await sharp(file).metadata();
      bytes += (await fs.stat(file)).size;
    } catch (error) {
      errors.push(name + ": " + error.message);
    }
  }
  for (const file of [
    "Sachin-Bhosale-Resume.pdf",
    "favicon.svg",
    "social-preview.jpg",
  ]) {
    try {
      await fs.access(path.join(root, file));
    } catch {
      errors.push(file + " is missing");
    }
  }
  const covers = require("../asset-sources/project-covers.json").covers;
  const illustrations = require("../asset-sources/illustrations/manifest.json").sources;
  for (const [id, source] of Object.entries(illustrations)) {
    try {
      await fs.access(path.resolve(root, "..", source));
      const file = path.join(root, "illustrations", `${id}.webp`);
      const meta = await sharp(file).metadata();
      if (meta.width !== 256 || meta.height !== 256 || !meta.hasAlpha)
        errors.push(`${id}: illustration must be transparent and 256 square`);
      bytes += (await fs.stat(file)).size;
    } catch (error) { errors.push(`${id}: ${error.message}`); }
  }
  if (covers.length !== 19 || new Set(covers.map((cover) => cover.id)).size !== 19)
    errors.push("Expected 19 unique project covers.");
  if (new Set(covers.map((cover) => cover.art)).size !== covers.length)
    errors.push("Each project cover must use a different niche illustration.");
  for (const cover of covers) {
    for (const format of ["webp", "jpg"]) {
      try {
        const file = path.join(root, "covers", `${cover.id}.${format}`);
        const meta = await sharp(file).metadata();
        if (meta.width !== 1200 || meta.height !== 630)
          errors.push(`${cover.id}.${format}: wrong cover dimensions`);
      } catch (error) { errors.push(`${cover.id}.${format}: ${error.message}`); }
    }
  }
  console.log(
    JSON.stringify(
      {
        portraitStates: states.length,
        artAssets: 6,
        projectCovers: covers.length,
        illustratedIcons: Object.keys(illustrations).length,
        mediaBytes: bytes,
        warnings,
        errors,
      },
      null,
      2,
    ),
  );
  if (errors.length) process.exitCode = 1;
}
main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
