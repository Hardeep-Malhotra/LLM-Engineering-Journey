import OpenAI from "openai";
import { env } from "../../config/env.js";

// Initialize OpenAI client
const openai = new OpenAI({
  apiKey: env.OPENAI_API_KEY,
});

// Embedding model
const EMBEDDING_MODEL = "text-embedding-3-small";

// Generate embedding for a single text
export const generateEmbedding = async (text: string): Promise<number[]> => {
  try {
    if (!text.trim()) {
      throw new Error("Text cannot be empty");
    }

    const response = await openai.embeddings.create({
      model: EMBEDDING_MODEL,
      input: text,
      encoding_format: "float",
    });

    return response.data[0].embedding;
  } catch (error) {
    console.error("Embedding generation failed:", error);
    throw error;
  }
};

// Generate embeddings for multiple texts
export const generateEmbeddings = async (
  texts: string[],
): Promise<number[][]> => {
  try {
    if (texts.length === 0) {
      return [];
    }

    if (texts.some((text) => !text.trim())) {
      throw new Error("All texts must be non-empty");
    }

    const response = await openai.embeddings.create({
      model: EMBEDDING_MODEL,
      input: texts,
      encoding_format: "float",
    });

    return response.data
      .sort((a, b) => a.index - b.index)
      .map((item) => item.embedding);
  } catch (error) {
    console.error("Batch embedding generation failed:", error);
    throw error;
  }
};
