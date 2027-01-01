// Only repository documents supply executable examples, never installed pages.
import { readFile, readdir } from "node:fs/promises";

const root = new URL("../../../../skills/engine-v3/", import.meta.url);
const names = (await readdir(new URL("references/", root))).filter((name) => name.endsWith(".md")).sort();

async function readGuide(file) {
  const text = await readFile(new URL(file, root), "utf8");
  const blocks = [...text.matchAll(/^```python\n([\s\S]*?)^```/gm)].map((match) => match[1]);
  return {
    file,
    text,
    games: blocks.filter((block) => block.includes("g.build()")),
    fragments: blocks.filter((block) => !block.includes("g.build()")),
  };
}

export const guides = await Promise.all(["SKILL.md", ...names.map((name) => "references/" + name)].map(readGuide));
