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

test("Korean article collections contain valid frontmatter", async () => {
  const collections = [
    path.join(projectRoot, "articles/archives/ko"),
    path.join(projectRoot, "backups/scuba/content/ko"),
  ];
  for (const directory of collections) {
    const files = await markdownFiles(directory);
    assert.ok(files.length > 0, `${directory} must contain articles`);
    for (const file of files) {
      const source = await readFile(file, "utf8");
      assert.match(source, /^---\n[\s\S]*?^id:\s*.+$/m);
      assert.match(source, /^title:\s*.+$/m);
      assert.match(source, /^date:\s*.+$/m);
    }
  }
});

test("site surfaces keep the shared publishing behavior", async () => {
  const productPage = await readFile(path.join(projectRoot, "src/pages/products/[type]/[slug].astro"), "utf8");
  assert.match(productPage, /code\.textContent = "복사됨"/);
  assert.doesNotMatch(productPage, /id="copy-status"/);
});

test("scuba backup covers all its published routes and referenced local images", async () => {
  const backup = path.join(projectRoot, "backups/scuba");
  const routes = JSON.parse(await readFile(path.join(backup, "route-map.json"), "utf8"));
  const published = new Set(routes.flatMap(({ url }) => url ? [url] : []));
  assert.equal(routes.length, 60);
  assert.equal(published.size, 37);
  for (const { file, slug, url, images, internalLinks } of routes) {
    assert.match(await readFile(path.join(backup, file), "utf8"), /^id: .+$/m);
    if (url) assert.equal(url, `/scuba/${slug}`);
    for (const image of images) {
      assert.ok((await readFile(path.resolve(backup, path.dirname(file), image))).length > 0);
    }
    for (const link of internalLinks) {
      assert.ok(published.has(link.replace("https://taehoonkwon.com", "").split("#")[0]));
    }
  }
});
