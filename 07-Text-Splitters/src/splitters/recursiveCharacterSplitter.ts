
export function recursiveCharacterSplitter(
  text: string,
  chunkSize: number,
  chunkOverlap: number
): string[] {

  // Input validation
  if (chunkSize <= 0) {
    throw new Error("Chunk size must be greater than 0");
  }

  if (chunkOverlap < 0 || chunkOverlap >= chunkSize) {
    throw new Error(
      "Chunk overlap must be smaller than chunk size"
    );
  }

  if (!text.trim()) {
    return [];
  }

  // Separator priority
  const separators = ["\n\n", "\n", " ", ""];

  // Step 1: Recursively split text
  function splitText(
    text: string,
    separatorIndex: number
  ): string[] {

    if (text.length <= chunkSize) {
      return [text];
    }

    if (separatorIndex >= separators.length) {
      return [text];
    }

    const separator = separators[separatorIndex];

    const parts = separator
      ? text.split(separator)
      : text.split("");

    const chunks: string[] = [];
    let currentChunk = "";

    for (const part of parts) {

      const candidate = currentChunk
        ? currentChunk + separator + part
        : part;

      if (candidate.length <= chunkSize) {
        currentChunk = candidate;
      } else {

        if (currentChunk) {
          chunks.push(currentChunk);
        }

        if (part.length > chunkSize) {
          chunks.push(
            ...splitText(part, separatorIndex + 1)
          );

          currentChunk = "";
        } else {
          currentChunk = part;
        }
      }
    }

    if (currentChunk) {
      chunks.push(currentChunk);
    }

    return chunks;
  }

  // Step 2: Generate chunks
  const initialChunks = splitText(text, 0);

  // Step 3: Add chunk overlap
  const finalChunks: string[] = [];

  for (const chunk of initialChunks) {

    if (finalChunks.length === 0) {
      finalChunks.push(chunk);
      continue;
    }

    const previousChunk =
      finalChunks[finalChunks.length - 1];

    const overlapText = previousChunk.slice(-chunkOverlap);

    const mergedChunk = overlapText + chunk;

    finalChunks.push(mergedChunk);
  }

  return finalChunks;
}
