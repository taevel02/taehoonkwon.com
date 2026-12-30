import assert from "node:assert/strict";
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

async function markdownFiles(directory) {
  return (await readdir(directory, { withFileTypes: true }))
    .filter((entry) => entry.isFile() && entry.name.endsWith(".md"))
    .map((entry) => path.join(directory, entry.name));
}

test("Korean articles contain valid frontmatter", async () => {
  const files = await markdownFiles(path.join(projectRoot, "articles"));
  assert.ok(files.length > 0, "articles must contain Markdown files");
  for (const file of files) {
    const source = await readFile(file, "utf8");
    assert.match(source, /^---\n[\s\S]*?^id:\s*.+$/m);
    assert.match(source, /^title:\s*.+$/m);
    assert.match(source, /^date:\s*.+$/m);
  }
});

test("site surfaces keep the shared publishing behavior", async () => {
  const productPage = await readFile(path.join(projectRoot, "src/pages/products/[type]/[slug].astro"), "utf8");
  assert.match(productPage, /code\.textContent = "복사됨"/);
  assert.doesNotMatch(productPage, /id="copy-status"/);
});
