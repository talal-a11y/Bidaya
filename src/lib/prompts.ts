// The workshop's paste-in prompts. The words around them live in content/survey.json ("prompts");
// each prompt itself is a text file in content/workshop/prompts, read when the site is built.
import fs from "node:fs";
import path from "node:path";
import { surveyCopy } from "./survey";

export type Prompt = (typeof surveyCopy.prompts.items)[number] & { text: string };

export function allPrompts(): Prompt[] {
  return surveyCopy.prompts.items.map((item) => ({
    ...item,
    text: fs.readFileSync(path.join(process.cwd(), "content/workshop/prompts", `${item.slug}.txt`), "utf8").trim(),
  }));
}
