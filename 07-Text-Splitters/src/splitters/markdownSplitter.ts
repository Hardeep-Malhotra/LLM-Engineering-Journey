
import type { MarkdownChunk } from "../types/markdown.js";

interface MarkdownSection {
  headingPath: string[];
  body: string;
}

// Step 1: Parse Markdown into heading-based sections
function parseMarkdown(text: string): MarkdownSection[] {
  const lines = text.replace(/\r\n?/g, "\n").split("\n");

  const sections: MarkdownSection[] = [];

  let headingPath: string[] = [];
  let body: string[] = [];

  let fenceCharacter = "";
  let fenceLength = 0;

  function saveSection() {
    const content = body.join("\n").trim();

    if (content || headingPath.length > 0) {
      sections.push({
        headingPath: [...headingPath],
        body: content
      });
    }
 
    body = [];
  }

  for (const line of lines) {
    const fenceMatch = line.match(/^\s*(`{3,}|~{3,})/);

    // Detect code fences so headings inside code are ignored
    if (fenceMatch) {
      const marker = fenceMatch[1];
      const character = marker[0];

      if (!fenceCharacter) {
        fenceCharacter = character;
        fenceLength = marker.length;
      } else if (
        character === fenceCharacter &&
        marker.length >= fenceLength
      ) {
        fenceCharacter = "";
        fenceLength = 0;
      }

      body.push(line);
      continue;
    }

    // Headings are recognized only outside fenced code blocks
    const headingMatch = !fenceCharacter
      ? line.match(/^(#{1,6})\s+(.+?)\s*#*\s*$/)
      : null;

    if (headingMatch) {
      saveSection();

      const level = headingMatch[1].length;
      const heading = `${headingMatch[1]} ${headingMatch[2]}`;

      // Remove headings at the same or deeper level
      headingPath = headingPath.slice(0, level - 1);

      headingPath[level - 1] = heading;
      continue;
    }

    body.push(line);
  }

  saveSection();

  return sections;
}

// Step 2: Find a natural boundary near the maximum allowed length
function findChunkEnd(
  text: string,
  start: number,
  maxEnd: number
): number {
  const minimumEnd = start + Math.floor((maxEnd - start) * 0.5);

  const separators = ["\n\n", "\n", " "];

  let bestEnd = -1;

  for (const separator of separators) {
    const position = text.lastIndexOf(separator, maxEnd - 1);

    if (position >= minimumEnd && position > bestEnd) {
      bestEnd = position;
    }
  }

  // Fall back to a hard character boundary
  return bestEnd > start ? bestEnd : maxEnd;
}

// Step 3: Split text with overlap and a strict content limit
function splitWithOverlap(
  text: string,
  maxContentSize: number,
  chunkOverlap: number
): string[] {
  const chunks: string[] = [];

  let start = 0;

  while (start < text.length) {
    let end = Math.min(
      start + maxContentSize,
      text.length
    );

    if (end < text.length) {
      end = findChunkEnd(text, start, end);
    }

    const chunk = text.slice(start, end).trim();

    if (chunk) {
      chunks.push(chunk);
    }

    if (end >= text.length) {
      break;
    }

    // Calculate next starting position
    const targetStart = Math.max(
      start + 1,
      end - chunkOverlap
    );

    // Prefer starting at a word boundary
    let nextStart = targetStart;

    while (
      nextStart < end &&
      /\s/.test(text[nextStart])
    ) {
      nextStart++;
    }

    start = nextStart;
  }

  return chunks;
}

// Step 4: Main Markdown Splitter
export function markdownSplitter(
  text: string,
  chunkSize: number,
  chunkOverlap: number
): MarkdownChunk[] {

  if (!Number.isInteger(chunkSize) || chunkSize <= 0) {
    throw new Error("Chunk size must be a positive integer");
  }

  if (
    !Number.isInteger(chunkOverlap) ||
    chunkOverlap < 0 ||
    chunkOverlap >= chunkSize
  ) {
    throw new Error(
      "Chunk overlap must be a non-negative integer smaller than chunk size"
    );
  }

  if (!text.trim()) {
    return [];
  }

  const sections = parseMarkdown(text);

  const finalChunks: MarkdownChunk[] = [];

  for (const section of sections) {
    const headingPrefix = section.headingPath.length
      ? section.headingPath.join("\n") + "\n\n"
      : "";

    // Heading is included in the final chunk size
    const maxContentSize = chunkSize - headingPrefix.length;

    if (maxContentSize <= 0) {
      throw new Error(
        "Heading is too long for the configured chunk size"
      );
    }

    if (!section.body.length) {
      finalChunks.push({
        pageContent: headingPrefix.trim(),
        metadata: {
          sourceType: "markdown",
          headingPath: section.headingPath,
          headingLevel: section.headingPath.length || null,
          chunkIndex: finalChunks.length
        }
      });

      continue;
    }

    const content = section.body;

    // Overlap must fit inside the available content space
    const effectiveOverlap = Math.min(
      chunkOverlap,
      maxContentSize - 1
    );

    const sectionChunks = splitWithOverlap(
      content,
      maxContentSize,
      effectiveOverlap
    );

    for (const chunk of sectionChunks) {
      const pageContent = headingPrefix + chunk;

      finalChunks.push({
        pageContent,
        metadata: {
          sourceType: "markdown",
          headingPath: section.headingPath,
          headingLevel: section.headingPath.length || null,
          chunkIndex: finalChunks.length
        }
      });
    }
  }

  return finalChunks;
}
