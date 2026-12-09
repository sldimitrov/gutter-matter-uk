// Checks that public/admin/config.yml (the CMS forms) and content/ (what the site reads)
// describe the same fields. A key the CMS doesn't know about could be dropped on save; a
// CMS field the content doesn't have means the form edits something the site never shows.
// Usage: npm run check:cms
import fs from "node:fs";
import path from "node:path";
import { parse } from "yaml";

const root = path.resolve(import.meta.dirname, "..");
const config = parse(fs.readFileSync(path.join(root, "public/admin/config.yml"), "utf8"));
const readJson = (rel) => JSON.parse(fs.readFileSync(path.join(root, rel), "utf8"));
const problems = [];

/** Compare one object's keys with a list of CMS field definitions, recursing into objects/lists. */
function compare(where, data, fields) {
  const names = fields.map((f) => f.name);
  for (const key of Object.keys(data)) {
    if (!names.includes(key)) problems.push(`${where}: "${key}" is in the content but has no CMS field`);
  }
  for (const field of fields) {
    const value = data[field.name];
    if (value === undefined) {
      if (field.required !== false) problems.push(`${where}: required CMS field "${field.name}" is missing from the content`);
      continue;
    }
    if (field.widget === "object" && field.fields) compare(`${where}.${field.name}`, value, field.fields);
    if (field.widget === "list" && field.fields) {
      value.forEach((item, i) => compare(`${where}.${field.name}[${i}]`, item, field.fields));
    }
  }
}

for (const collection of config.collections) {
  if (collection.folder) {
    const dir = path.join(root, collection.folder);
    for (const file of fs.readdirSync(dir).filter((f) => f.endsWith(".json"))) {
      const rel = `${collection.folder}/${file}`;
      compare(rel, readJson(rel), collection.fields);
    }
  }
  for (const entry of collection.files ?? []) {
    compare(entry.file, readJson(entry.file), entry.fields);
  }
}

// Every content file should be editable from the CMS.
const covered = new Set(config.collections.flatMap((c) => (c.files ?? []).map((f) => f.file)));
const folders = config.collections.filter((c) => c.folder).map((c) => c.folder);
for (const file of fs.readdirSync(path.join(root, "content")).filter((f) => f.endsWith(".json"))) {
  if (!covered.has(`content/${file}`)) problems.push(`content/${file} is not editable in the CMS`);
}
for (const dir of fs.readdirSync(path.join(root, "content"), { withFileTypes: true }).filter((d) => d.isDirectory())) {
  if (!folders.includes(`content/${dir.name}`)) problems.push(`content/${dir.name}/ is not editable in the CMS`);
}

if (problems.length) {
  console.error(`CMS config and content disagree:\n${problems.map((p) => `  - ${p}`).join("\n")}`);
  process.exit(1);
}
console.log("CMS config matches content/ ✓");
