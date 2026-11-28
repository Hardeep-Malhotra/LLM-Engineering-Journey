
import { readFile } from "node:fs/promises";
import path from "node:path";

import type { Document } from "../types/document";


export class TextLoader {

  constructor(private filePath: string) {}

  async load(): Promise<Document[]> {

    try {

      // Read the text file
      const content = await readFile(this.filePath, "utf-8");

      // Create a Document object
      const document: Document = {

        pageContent: content,

        metadata: {
          source: path.basename(this.filePath),
          fileType: "txt"
        }

      };

      // Return documents as an array
      return [document];

    } catch (error) {

      if (error instanceof Error) {
        throw new Error(
          `Failed to load text file: ${error.message}`
        );
      }

      throw error;
    }
  }
}
