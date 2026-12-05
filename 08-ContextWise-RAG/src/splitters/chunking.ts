import { RecursiveCharacterTextSplitter } from "@langchain/textsplitters";
import type { Document } from "../types/document.js";

export async function createChunk(
  text: string,
  chunkSize: number,
  chunkOverlap: number,
): Promise<Document[]> {
  const sections = text.split(/(?=^#{1,6}\s)/m);

  const splitter = new RecursiveCharacterTextSplitter({
    chunkSize,
    chunkOverlap,
  });

  const documents: Document[] = [];

  let parentHeading: string | null = null;
  let currentHeading: string | null = null;

  for (const section of sections) {
    const headingMatch = section.match(/^(#{1,6})\s+(.+)/);

    if (headingMatch) {
      const level = headingMatch[1].length;
      const heading = headingMatch[2].trim();

      if (level === 2) {
        parentHeading = heading;
      }

      currentHeading = heading;
    }

    const chunks = await splitter.splitText(section);

    for (const chunk of chunks) {
      documents.push({
        pageContent: chunk,
        metadata: {
          source: "employee-policy.md",
          heading: currentHeading,
          parentHeading,
        },
      });
    }
  }

  return documents;
}
