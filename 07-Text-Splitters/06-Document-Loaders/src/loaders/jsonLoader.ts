
import { readFile } from "node:fs/promises";
import path from "node:path";

import type { Document } from "../types/document.js";

export class JSONLoader {
  constructor(private filePath: string) {}

  async load(): Promise<Document[]> {
    try {
      // Step 1: Read JSON file
      const content = await readFile(this.filePath, "utf-8");

      // Step 2: Parse JSON string into JavaScript data
      const records = JSON.parse(content) as Record<string, unknown>[];

      // Step 3: Convert each record into a Document
      const documents: Document[] = records.map((record, index) => {

        const pageContent = Object.entries(record)
          .map(([key, value]) => `${key}: ${String(value)}`)
          .join(", ");

        return {
          pageContent,
          metadata: {
            source: path.basename(this.filePath),
            fileType: "json",
            recordNumber: index + 1
          }
        };
      });

      // Step 4: Return Documents
      return documents;

    } catch (error) {
      if (error instanceof Error) {
        throw new Error(`Failed to load JSON: ${error.message}`);
      }

      throw error;
    }
  }
}
