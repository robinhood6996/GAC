import type { Block } from "@/lib/blog";

/*
 * Blog bodies are edited as simple markdown and stored as blocks:
 *   ## Heading        -> h2
 *   - item            -> list (consecutive lines)
 *   > tip text        -> highlighted tip
 *   blank-line separated text -> paragraph
 */
export function textToBlocks(text: string): Block[] {
  const blocks: Block[] = [];
  const chunks = text.replace(/\r\n/g, "\n").split(/\n\s*\n/);
  for (const raw of chunks) {
    const chunk = raw.trim();
    if (!chunk) continue;
    const ls = chunk.split("\n").map((l) => l.trim());
    if (ls.every((l) => /^[-*]\s+/.test(l))) {
      blocks.push({ type: "ul", items: ls.map((l) => l.replace(/^[-*]\s+/, "")) });
    } else if (ls.length === 1 && /^#{2,3}\s+/.test(ls[0])) {
      blocks.push({ type: "h2", text: ls[0].replace(/^#{2,3}\s+/, "") });
    } else if (ls.every((l) => l.startsWith(">"))) {
      blocks.push({ type: "tip", text: ls.map((l) => l.replace(/^>\s?/, "")).join(" ") });
    } else {
      // A heading line followed by text in the same chunk: split it.
      if (/^#{2,3}\s+/.test(ls[0])) {
        blocks.push({ type: "h2", text: ls[0].replace(/^#{2,3}\s+/, "") });
        ls.shift();
      }
      blocks.push({ type: "p", text: ls.join(" ") });
    }
  }
  return blocks;
}

export function blocksToText(blocks: Block[]): string {
  return blocks
    .map((b) => {
      switch (b.type) {
        case "h2": return `## ${b.text}`;
        case "ul": return b.items.map((i) => `- ${i}`).join("\n");
        case "tip": return `> ${b.text}`;
        default: return b.text;
      }
    })
    .join("\n\n");
}

export const readingMinutes = (blocks: Block[]) => {
  const words = blocks.map((b) => (b.type === "ul" ? b.items.join(" ") : b.text)).join(" ").split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
};
