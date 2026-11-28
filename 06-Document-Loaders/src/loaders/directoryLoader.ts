
import { readdir } from "node:fs/promises";
import path from "node:path";

import type { Document } from "../types/document.js";

import { TextLoader } from "./textLoader.js";
import { PDFLoader } from "./pdfLoader.js";

export class DirectoryLoader {
  constructor(private directoryPath: string) {}

  async load(): Promise<Document[]> {
    try {
      // Step 1: Read all entries from directory
      const entries = await readdir(this.directoryPath, {
        withFileTypes: true
      });

      // Step 2: Create an empty Documents array
      const documents: Document[] = [];

      // Step 3: Process every entry
      for (const entry of entries) {

        // Ignore folders for now
        if (!entry.isFile()) {
          continue;
        }

        const filePath = path.join(
          this.directoryPath,
          entry.name
        );

        // Step 4: Identify file extension
        const extension = path.extname(entry.name).toLowerCase();

        let fileDocuments: Document[] = [];

        // Step 5: Select appropriate loader
        if (extension === ".txt") {
          const loader = new TextLoader(filePath);
          fileDocuments = await loader.load();

        } else if (extension === ".pdf") {
          const loader = new PDFLoader(filePath);
          fileDocuments = await loader.load();

        } else {
          continue;
        }

        // Step 6: Combine documents
        documents.push(...fileDocuments);
      }

      // Step 7: Return all documents
      return documents;

    } catch (error) {
      if (error instanceof Error) {
        throw new Error(
          `Failed to load directory: ${error.message}`
        );
      }

      throw error;
    }
  }
}
