import assert from "node:assert/strict";
import { promises as fs } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { missingRequiredLiterals, validateRequiredFencedOutput } from "./lib/content-protection.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const sourceMap = JSON.parse(await fs.readFile(path.join(ROOT, "skills", "luffyliu-site-content-maintainer", "references", "gptpmt-source-map.yml"), "utf8"));
const tokenRule = sourceMap.chapters.find((chapter) => chapter.contentKey === "tutorial.prompt-engineering.tokens");
const xmlRule = {
  language: "text",
  heading_level: 3,
  owners: ["Emily Martinez", "David Wilson", "Mary Johnson", "Robert Brown", "Lisa Taylor"],
  missing_deadline_line_by_locale: {
    en: "- Deadline: Not provided"
  }
};

assert.deepEqual(
  missingRequiredLiterals(
    "I love GPT pmt. 22755, 239 E5 AE B6 https://platform.openai.com/tokenizer",
    tokenRule.required_literals_all_locales
  ),
  [],
  "the complete Token experiment fixture must pass"
);
assert.deepEqual(
  missingRequiredLiterals("I love GPT pmt. 22755, 239 E5 AE B6", tokenRule.required_literals_all_locales),
  ["https://platform.openai.com/tokenizer"],
  "removing the official tokenizer link must fail"
);

const completeOutput = {
  language: "text",
  content: [
    "## Action Items",
    "### Emily Martinez",
    "- Item: Example",
    "- Deadline: Not provided",
    "",
    "### David Wilson",
    "- Item: Example",
    "- Deadline: Not provided",
    "",
    "### Mary Johnson",
    "- Item: Example",
    "- Deadline: Not provided",
    "",
    "### Robert Brown",
    "- Item: Example",
    "- Deadline: Not provided",
    "",
    "### Lisa Taylor",
    "- Item: Example",
    "- Deadline: Not provided"
  ].join("\n")
};
assert.deepEqual(validateRequiredFencedOutput([completeOutput], xmlRule, "en"), [], "the complete five-owner output fixture must pass");

const onlyEmily = {
  ...completeOutput,
  content: ["## Action Items", "### Emily Martinez", "- Item: Example", "- Deadline: Not provided"].join("\n")
};
assert.ok(
  validateRequiredFencedOutput([onlyEmily], xmlRule, "en").some((issue) => issue.includes("each required owner heading exactly once")),
  "an output reduced to Emily alone must fail"
);

const lisaDeadlineRemoved = {
  ...completeOutput,
  content: completeOutput.content.replace("### Lisa Taylor\n- Item: Example\n- Deadline: Not provided", "### Lisa Taylor\n- Item: Example")
};
assert.ok(
  validateRequiredFencedOutput([lisaDeadlineRemoved], xmlRule, "en").some((issue) => issue.startsWith("Lisa Taylor section")),
  "each owner must retain an explicit missing-deadline value"
);

console.log("Protected-content regression fixtures passed.");
