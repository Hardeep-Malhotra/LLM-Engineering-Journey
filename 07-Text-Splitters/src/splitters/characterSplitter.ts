export function characterSplitter(
  text: string,
  chunkSize: number,
  chunkOverlap: number
): string[] {

  if (chunkSize <= 0) {
    throw new Error("Chunk size must be greater than 0");
  }

  if (chunkOverlap < 0 || chunkOverlap >= chunkSize) {
    throw new Error("Chunk overlap must be smaller than chunk size");
  }

  const chunks: string[] = [];

  let start = 0;

  while (start < text.length) {

    const end = start + chunkSize;

    const chunk = text.slice(start, end);

    chunks.push(chunk);
 console.log("Start:", start);
    console.log("End:", end);
    console.log("Chunk:", chunk);
    console.log("----------------");
    start += chunkSize - chunkOverlap;
  }

  return chunks;
}