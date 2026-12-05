
import { readFile } from "node:fs/promises";
import { createChunk } from "./splitters/chunking.js";

async function main() {
  const text = await readFile(
    "./data/employee-policy.md",
    "utf-8"
  );

  const chunks = await createChunk(text, 300, 60);

  console.log("\nTotal Chunks:", chunks.length);

  chunks.forEach((doc, index) => {
    console.log(`\nChunk ${index + 1}`);

    console.log("Content:", doc.pageContent);
    console.log("Metadata:", doc.metadata);
    console.log("Length:", doc.pageContent.length);

    console.log("-------------------------");
  });
}

main().catch(console.error);
