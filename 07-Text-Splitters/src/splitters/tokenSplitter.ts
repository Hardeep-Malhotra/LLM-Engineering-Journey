import { getEncoding } from "js-tiktoken";

export function tokenSplitter(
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

  const encoder = getEncoding("cl100k_base");

  const tokens = encoder.encode(text);

console.log("Token IDs:", tokens);
console.log("Total Tokens:", tokens.length);
console.log("Total Characters:", text.length);
  
  const chunks: string[] = [];

  let start = 0;

  while (start < tokens.length) {

    const end = start + chunkSize;

    const chunkTokens = tokens.slice(start, end);

    const chunkText = encoder.decode(chunkTokens);

    chunks.push(chunkText);
console.log({
  start,
  end,
  tokenCount: chunkTokens.length,
  chunkText
});
    start += chunkSize - chunkOverlap;
  }



  return chunks;
}