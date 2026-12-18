import MarkdownIt from "markdown-it";
import markdownItAnchor from "markdown-it-anchor";
import markdownItCjkFriendly from "markdown-it-cjk-friendly";
import { iconArrowRight, iconArrowLeft, iconArrowUpRight } from "./icons.mjs";

export function createMarkdownRenderer({ slugify } = {}) {
  const md = new MarkdownIt({
    html: false,
    linkify: true,
    typographer: false
  });

  // CommonMark's delimiter rules reject natural CJK such as
  // `**正确性：**事实`. This maintained extension changes only the
  // emphasis boundary rules and keeps standard Markdown behavior elsewhere.
  md.use(markdownItCjkFriendly);

  // Prose sequences use the same icons as navigation. Leave code and attributes literal.
  const arrows = { "→": iconArrowRight(), "←": iconArrowLeft(), "↗": iconArrowUpRight() };
  const renderText = md.renderer.rules.text;
  md.renderer.rules.text = (...args) => renderText(...args).replace(/(?<=\s)[→←↗](?=\s)/gu, arrow => arrows[arrow]);

  if (slugify) md.use(markdownItAnchor, { level: [2, 3], slugify });
  return md;
}
