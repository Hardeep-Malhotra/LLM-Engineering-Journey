
import mongoose from "mongoose";

import { DocumentChunkModel } from "./document-chunk.model.js";
import { generateEmbeddings } from "./embedding.service.js";
import type { TextChunk } from "../chunking/chunking.service.js";

export const storeDocumentChunks = async (
  documentId: string,
  chunks: TextChunk[],
): Promise<number> => {
  try {
    if (!mongoose.isValidObjectId(documentId)) {
      throw new Error("Invalid document ID");
    }

    if (chunks.length === 0) {
      return 0;
    }

    // Generate embeddings for all chunks
    const texts = chunks.map((chunk) => chunk.content);

    const embeddings = await generateEmbeddings(texts);

    if (embeddings.length !== chunks.length) {
      throw new Error("Chunks and embeddings count mismatch");
    }

    // Combine chunks with their embeddings
    const documents = chunks.map((chunk, index) => ({
      documentId: new mongoose.Types.ObjectId(documentId),
      content: chunk.content,
      chunkIndex: chunk.chunkIndex,
      embedding: embeddings[index],
    }));

    // Store chunks and embeddings in MongoDB
    await DocumentChunkModel.insertMany(documents);

    console.log(`${documents.length} chunks stored successfully!`);

    return documents.length;
  } catch (error) {
    console.error("Vector storage failed:", error);
    throw error;
  }
};
