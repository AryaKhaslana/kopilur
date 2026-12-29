import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const PUBLIC_DIR = path.join(ROOT, "public");
const MENU_BUDGET_BYTES = 120 * 1024;
const SPACE_BUDGET_BYTES = 150 * 1024;
const MODELS_TOTAL_BUDGET_BYTES = 2 * 1024 * 1024;
const EXPECTED_MODEL_COUNT = 6;

function formatKB(bytes) {
  return `${(bytes / 1024).toFixed(1)} KB`;
}

function checkImageList(label, relativePaths, budgetBytes) {
  let failed = 0;
  let totalBytes = 0;
  console.log(`\n[${label}] (${relativePaths.length} files, budget < ${formatKB(budgetBytes)}/file)`);

  for (const rel of relativePaths) {
    const cleanRel = rel.replace(/^\/+/, "");
    const fullPath = path.join(PUBLIC_DIR, cleanRel);
    if (!fs.existsSync(fullPath)) {
      console.log(`  MISSING  ${rel}`);
      failed += 1;
      continue;
    }
    const size = fs.statSync(fullPath).size;
    totalBytes += size;
    if (size >= budgetBytes) {
      console.log(`  OVER     ${rel} (${formatKB(size)})`);
      failed += 1;
    } else {
      console.log(`  OK       ${rel} (${formatKB(size)})`);
    }
  }

  console.log(`  Subtotal: ${formatKB(totalBytes)}`);
  return failed;
}

let failures = 0;

// 1. Menu images from src/data/menu.json
const menuJsonPath = path.join(ROOT, "src/data/menu.json");
const menuItems = JSON.parse(fs.readFileSync(menuJsonPath, "utf8"));
const menuImages = [...new Set(menuItems.map((item) => item.image))];
failures += checkImageList("Menu WebP", menuImages, MENU_BUDGET_BYTES);

// 2. Space images extracted from src/data/spacePhotos.ts
const spaceTsPath = path.join(ROOT, "src/data/spacePhotos.ts");
const spaceSource = fs.readFileSync(spaceTsPath, "utf8");
const spaceMatches = [...spaceSource.matchAll(/\/images\/space\/[a-z0-9-]+\.webp/gi)];
const spaceImages = [...new Set(spaceMatches.map((m) => m[0]))];
failures += checkImageList("Space WebP", spaceImages, SPACE_BUDGET_BYTES);

// 3. GLB models in public/models/
const modelsDir = path.join(PUBLIC_DIR, "models");
console.log(`\n[Models GLB] (expect ${EXPECTED_MODEL_COUNT} files, total < ${(MODELS_TOTAL_BUDGET_BYTES / (1024 * 1024)).toFixed(1)} MB)`);
if (!fs.existsSync(modelsDir)) {
  console.log("  MISSING  public/models/");
  failures += 1;
} else {
  const glbFiles = fs
    .readdirSync(modelsDir)
    .filter((f) => f.endsWith(".glb"))
    .sort();
  let modelTotal = 0;
  for (const file of glbFiles) {
    const size = fs.statSync(path.join(modelsDir, file)).size;
    modelTotal += size;
    console.log(`  OK       /models/${file} (${formatKB(size)})`);
  }
  console.log(`  Count: ${glbFiles.length}, Total: ${formatKB(modelTotal)}`);
  if (glbFiles.length !== EXPECTED_MODEL_COUNT) {
    console.log(`  ERROR    Expected ${EXPECTED_MODEL_COUNT} GLB files, found ${glbFiles.length}`);
    failures += 1;
  }
  if (modelTotal >= MODELS_TOTAL_BUDGET_BYTES) {
    console.log(`  OVER     Total GLB size exceeds ${(MODELS_TOTAL_BUDGET_BYTES / (1024 * 1024)).toFixed(1)} MB`);
    failures += 1;
  }
}

console.log(failures === 0 ? "\nRESULT: PASS (0 issues)" : `\nRESULT: FAIL (${failures} issue(s))`);
process.exit(failures === 0 ? 0 : 1);
