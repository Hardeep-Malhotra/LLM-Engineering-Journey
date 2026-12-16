
import { connectDatabase } from "./src/config/database.js";
import { semanticSearch } from "./src/modules/retrieval/semantic-search.service.js";

try {
  await connectDatabase();

  const results = await semanticSearch(
    "What is used for backend development in JavaScript?",
    { limit: 5 }
  );

  console.log("\nSemantic Search Results:\n");

  results.forEach((result, index) => {
    console.log(`Result ${index + 1}`);
    console.log("Content:", result.content);
    console.log("Document ID:", result.documentId);
    console.log("Chunk Index:", result.chunkIndex);
    console.log("Similarity Score:", result.score);
    console.log("--------------------------");
  });

  await import("mongoose").then(({ default: mongoose }) =>
    mongoose.disconnect()
  );
} catch (error) {
  console.error(error);
  process.exitCode = 1;
}
