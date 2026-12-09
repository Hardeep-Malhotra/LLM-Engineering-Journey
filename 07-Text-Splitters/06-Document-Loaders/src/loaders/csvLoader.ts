
import { readFile } from "node:fs/promises";
import path from "node:path";

import { parse } from "csv-parse/sync";

import type { Document } from "../types/document.js";

export class CSVLoader {
  constructor(private filePath: string) {}

  async load(): Promise<Document[]> {
    try {
      // Step 1: Read CSV file
      const content = await readFile(this.filePath, "utf-8");

      // Step 2: Parse CSV data
      const records = parse(content, {
        columns: true,
        skip_empty_lines: true,
        trim: true
      }) as Record<string, string>[];

      // Step 3: Convert each row into a Document
      const documents: Document[] = records.map((record, index) => {

        const pageContent = Object.entries(record)
          .map(([key, value]) => `${key}: ${value}`)
          .join(", ");

        const document: Document = {
          pageContent,
          metadata: {
            source: path.basename(this.filePath),
            fileType: "csv",
            rowNumber: index + 1
          }
        };

        return document;
      });

      // Step 4: Return all documents
      return documents;

    } catch (error) {
      if (error instanceof Error) {
        throw new Error(`Failed to load CSV: ${error.message}`);
      }

      throw error;
    }
  }
}
