import { DocumentChunkModel } from "../embeddings/document-chunk.model.js";
import { generateEmbedding } from "../embeddings/embedding.service.js";

interface SearchOptions {
  limit?: number;
}

export interface SearchResult {
  content: string;
  documentId: string;
  chunkIndex: number;
  score: number;
}

export const semanticSearch = async (
  query: string,
  options: SearchOptions = {},
): Promise<SearchResult[]> => {
  try {
    if (!query.trim()) {
      throw new Error("Search query cannot be empty");
    }

    const { limit = 5 } = options;

    if (!Number.isInteger(limit) || limit <= 0 || limit > 100) {
      throw new Error("Limit must be between 1 and 100");
    }

    // Generate embedding for user query
    const queryEmbedding = await generateEmbedding(query);

    // Perform vector similarity search
    const results = await DocumentChunkModel.aggregate([
      {
        $vectorSearch: {
          index: "chunk_vector_index",
          path: "embedding",
          queryVector: queryEmbedding,
          numCandidates: Math.max(limit * 20, 100),
          limit,
        },
      },
      {
        $project: {
          _id: 0,
          content: 1,
          documentId: 1,
          chunkIndex: 1,
          score: {
            $meta: "vectorSearchScore",
          },
        },
      },
    ]);

    return results as SearchResult[];
  } catch (error) {
    console.error("Semantic search failed:", error);
    throw error;
  }
};
