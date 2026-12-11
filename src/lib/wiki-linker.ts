import {
  ContentBlock,
  EntityType,
  getEntityHref,
  InlineSegment,
  TocHeading,
  WikiAliasEntry,
} from "@/types/wiki";

export function slugifyVietnamese(input: string): string {
  return input
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}

function escapeRegExp(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

/**
 * Parses structured Wiki Markdown into safe React-renderable ContentBlocks,
 * extracts Table of Contents (H2/H3), resolves explicit [[Wiki Links]],
 * and auto-links the FIRST occurrence of known historical entities/aliases (Wikipedia rule).
 */
export function parseWikiMarkdown(
  markdown: string,
  dictionary: WikiAliasEntry[],
  currentSlug: string
): { blocks: ContentBlock[]; toc: TocHeading[]; linkedEntities: WikiAliasEntry[] } {
  const toc: TocHeading[] = [];
  const blocks: ContentBlock[] = [];
  const linkedSlugs = new Set<string>([currentSlug]);
  const linkedEntitiesMap = new Map<string, WikiAliasEntry>();

  // Sort dictionary longest-match-first so "Trần Hưng Đạo" matches before "Nhà Trần"
  const sortedDict = [...dictionary]
    .filter((d) => d.slug !== currentSlug && d.aliasText.trim().length >= 3)
    .sort((a, b) => b.aliasText.length - a.aliasText.length);

  const byLowerAlias = new Map<string, WikiAliasEntry>();
  const bySlug = new Map<string, WikiAliasEntry>();
  for (const entry of sortedDict) {
    const key = entry.aliasText.toLowerCase();
    if (!byLowerAlias.has(key)) {
      byLowerAlias.set(key, entry);
    }
    if (!bySlug.has(entry.slug)) {
      bySlug.set(entry.slug, entry);
    }
  }

  const autoRegex =
    sortedDict.length > 0
      ? new RegExp(
          `(${sortedDict.map((e) => escapeRegExp(e.aliasText)).join("|")})`,
          "gi"
        )
      : null;

  function tokenizeInline(line: string): InlineSegment[] {
    // Pass 1: Resolve explicit [[target]] or [[slug|Label]]
    const explicitParts: InlineSegment[] = [];
    const explicitRegex = /\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g;
    let lastIdx = 0;
    let match: RegExpExecArray | null;

    while ((match = explicitRegex.exec(line)) !== null) {
      if (match.index > lastIdx) {
        explicitParts.push({
          type: "text",
          content: line.slice(lastIdx, match.index),
        });
      }
      const rawTarget = match[1].trim();
      const displayText = (match[2] || match[1]).trim();
      const found =
        bySlug.get(rawTarget) ||
        byLowerAlias.get(rawTarget.toLowerCase()) ||
        bySlug.get(slugifyVietnamese(rawTarget));

      if (found && found.slug !== currentSlug) {
        linkedSlugs.add(found.slug);
        linkedEntitiesMap.set(found.slug, found);
        explicitParts.push({
          type: "wikilink",
          displayText,
          slug: found.slug,
          entityType: found.entityType,
          href: getEntityHref(found.entityType, found.slug),
        });
      } else {
        explicitParts.push({ type: "text", content: displayText });
      }
      lastIdx = match.index + match[0].length;
    }
    if (lastIdx < line.length) {
      explicitParts.push({ type: "text", content: line.slice(lastIdx) });
    }

    if (!autoRegex) return explicitParts;

    // Pass 2: Auto-link FIRST occurrence of remaining dictionary entities in plain text segments
    const finalSegments: InlineSegment[] = [];
    for (const seg of explicitParts) {
      if (seg.type !== "text") {
        finalSegments.push(seg);
        continue;
      }

      const text = seg.content;
      let cursor = 0;
      autoRegex.lastIndex = 0;
      let m: RegExpExecArray | null;

      while ((m = autoRegex.exec(text)) !== null) {
        const matchedStr = m[0];
        const start = m.index;
        const end = start + matchedStr.length;

        // Check word boundaries so substrings inside words aren't matched
        const prevChar = start > 0 ? text[start - 1] : " ";
        const nextChar = end < text.length ? text[end] : " ";
        const isBoundary =
          /[\s,.;:!?()"'“”‘’\-[\]]/.test(prevChar) &&
          /[\s,.;:!?()"'“”‘’\-[\]]/.test(nextChar);

        const entry = byLowerAlias.get(matchedStr.toLowerCase());
        if (isBoundary && entry && !linkedSlugs.has(entry.slug)) {
          if (start > cursor) {
            finalSegments.push({
              type: "text",
              content: text.slice(cursor, start),
            });
          }
          linkedSlugs.add(entry.slug);
          linkedEntitiesMap.set(entry.slug, entry);
          finalSegments.push({
            type: "wikilink",
            displayText: matchedStr,
            slug: entry.slug,
            entityType: entry.entityType as EntityType,
            href: getEntityHref(entry.entityType, entry.slug),
          });
          cursor = end;
        }
      }

      if (cursor < text.length) {
        finalSegments.push({ type: "text", content: text.slice(cursor) });
      }
    }

    return finalSegments;
  }

  const lines = markdown.split(/\r?\n/);
  let listBuffer: InlineSegment[][] = [];

  function flushList() {
    if (listBuffer.length > 0) {
      blocks.push({ type: "list", items: listBuffer });
      listBuffer = [];
    }
  }

  for (const rawLine of lines) {
    const trimmed = rawLine.trim();
    if (!trimmed) {
      flushList();
      continue;
    }

    if (trimmed.startsWith("### ")) {
      flushList();
      const text = trimmed.slice(4).trim();
      const id = slugifyVietnamese(text);
      toc.push({ id, text, level: 3 });
      blocks.push({ type: "h3", id, text });
    } else if (trimmed.startsWith("## ")) {
      flushList();
      const text = trimmed.slice(3).trim();
      const id = slugifyVietnamese(text);
      toc.push({ id, text, level: 2 });
      blocks.push({ type: "h2", id, text });
    } else if (trimmed.startsWith("> ")) {
      flushList();
      blocks.push({ type: "quote", text: trimmed.slice(2).trim() });
    } else if (trimmed.startsWith("- ")) {
      listBuffer.push(tokenizeInline(trimmed.slice(2).trim()));
    } else {
      flushList();
      blocks.push({ type: "paragraph", segments: tokenizeInline(trimmed) });
    }
  }
  flushList();

  return {
    blocks,
    toc,
    linkedEntities: Array.from(linkedEntitiesMap.values()),
  };
}
