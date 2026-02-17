import { mkdirSync, writeFileSync, existsSync, readdirSync } from "fs";
import { join } from "path";

// --- Chemin racine
const root = join(process.cwd(), "src");

// --- Utils
function simpleHash(name: string): string {
  const str = name.trim().toLowerCase();
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = (hash << 5) - hash + str.charCodeAt(i);
    hash |= 0; // Convert to 32bit integer
  }
  return hash.toString();
}

function createDir(path: string): void {
  if (!existsSync(path)) mkdirSync(path, { recursive: true });
  const indexPath = join(path, "index.ts");
  if (!existsSync(indexPath)) writeFileSync(indexPath, "");
}

function appendToIndex(baseIndexPath: string, subDirNames: string[]): void {
  let content = "";
  subDirNames.forEach((dir) => {
    content += `export * from './${dir}';\n`;
  });
  writeFileSync(baseIndexPath, content);
}

function featureExists(featureName: string, existingFeatures: string[]): boolean {
  const featureHash = simpleHash(featureName);
  return existingFeatures.some((f) => simpleHash(f) === featureHash);
}

// --- Structure
const structure = {
  app: ["components", "hooks", "pages", "routes", "layouts", "providers"],
  shared: ["components", "hooks", "utils", "constants", "lib", "types"],
  featureSubdirs: ["api", "components", "hooks", "pages", "store", "types", "utils"],
};

// --- Création de la base
function ensureBaseStructure(): void {
  Object.entries(structure)
    .filter(([key]) => key !== "featureSubdirs")
    .forEach(([dirName, subDirs]) => {
      const dirPath = join(root, dirName);
      createDir(dirPath);
      subDirs.forEach((sub) => createDir(join(dirPath, sub)));
      appendToIndex(join(dirPath, "index.ts"), subDirs);
    });
}

// --- Génération des features
function generateFeatures(features: string[]): { created: string[]; skipped: string[] } {
  const featuresPath = join(root, "features");
  createDir(featuresPath);

  const existing = existsSync(featuresPath)
    ? readdirSync(featuresPath).filter((f) => !f.startsWith("."))
    : [];

  const created: string[] = [];
  const skipped: string[] = [];

  features.forEach((feature) => {
    if (featureExists(feature, existing)) {
      skipped.push(feature);
      return;
    }

    const featurePath = join(featuresPath, feature);
    createDir(featurePath);
    structure.featureSubdirs.forEach((sub) => createDir(join(featurePath, sub)));
    appendToIndex(join(featurePath, "index.ts"), structure.featureSubdirs);
    created.push(feature);
  });

  const finalFeatures = [...new Set([...existing, ...created])];
  appendToIndex(join(featuresPath, "index.ts"), finalFeatures);

  return { created, skipped };
}

// --- Main
const features = process.argv.slice(2);

if (features.length === 0) {
  console.log("⚠️  Aucun nom de feature spécifié. Exemple :");
  console.log("   npm run generate:file users staff_journal");
  process.exit(1);
}

console.log("🚀 Génération de la structure...");

ensureBaseStructure();
const { created, skipped } = generateFeatures(features);

console.log("\n✅ Structure de base vérifiée.");
if (created.length) console.log("🆕 Features créées :", created.join(", "));
if (skipped.length) console.log("⚠️ Déjà existantes :", skipped.join(", "));
console.log("\n🎉 Terminé !");
