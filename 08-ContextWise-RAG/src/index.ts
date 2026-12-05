
import { readFile } from "node:fs/promises";
import { createChunk } from "./splitters/chunking.js";

async function main() {
    console.log("Expir  3: chunksize 200 , cunkoverlap 0")
  const text = await readFile(
    "./data/employee-policy.md",
    "utf-8"
  );

  const chunkSize = 300;
  const chunkOverlap = 60;

  const chunks = await createChunk(
    text,
    chunkSize,
    chunkOverlap
  );

  console.log("\nTotal Chunks:", chunks.length);

  chunks.forEach((chunk:string, index:number) => {
    console.log({
      chunkNumber: index + 1,
      content: chunk,
      length: chunk.length,
    });

    console.log("-------------------------");
  });
}

main().catch(console.error);
