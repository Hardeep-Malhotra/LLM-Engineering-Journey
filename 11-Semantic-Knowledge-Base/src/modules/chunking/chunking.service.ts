interface ChunkOptions {
  chunkSize?: number;
  chunkOverlap?: number;
}

export interface TextChunk {
  content: string;
  chunkIndex: number;
}

export const chunkText = (
  text: string,
  options: ChunkOptions = {},
): TextChunk[] => {
  const { chunkSize = 1000, chunkOverlap = 200 } = options;

  // Validate input
  if (!text.trim()) {
    return [];
  }

  if (chunkSize <= 0 || chunkOverlap < 0) {
    throw new Error("Invalid chunk configuration");
  }

  if (chunkOverlap >= chunkSize) {
    throw new Error("Chunk overlap must be smaller than chunk size");
  }

  // Normalize whitespace
  const normalizedText = text.trim().replace(/\s+/g, " ");

  const chunks: TextChunk[] = [];

  let startIndex = 0;
  let chunkIndex = 0;

  while (startIndex < normalizedText.length) {
    const endIndex = Math.min(startIndex + chunkSize, normalizedText.length);

    const chunkContent = normalizedText.slice(startIndex, endIndex);

    chunks.push({
      content: chunkContent,
      chunkIndex,
    });

    chunkIndex++;

    const step = chunkSize - chunkOverlap;

    startIndex += step;
  }

  return chunks;
};
