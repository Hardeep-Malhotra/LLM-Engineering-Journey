import { RecursiveCharacterTextSplitter } from "@langchain/textsplitters";

export async function createChunk(
  text: string,
  chunkSize: number,
  chunkOverlap: number,
): Promise<string[]> {
  const splitter = new RecursiveCharacterTextSplitter({
    chunkSize,
    chunkOverlap,
  });

  const chunks = await splitter.splitText(text);
  return chunks;
}
