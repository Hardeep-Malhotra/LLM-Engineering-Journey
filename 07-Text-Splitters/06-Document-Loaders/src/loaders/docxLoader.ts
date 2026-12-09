
import { readFile } from "node:fs/promises";
import path from "node:path";
import mammoth from "mammoth";

import type { Document } from "../types/document.js";

export class DOCXLoader {
  constructor(private filePath: string) {}

  async load(): Promise<Document[]> {
    try {
      // Step 1: Read DOCX file
      const fileBuffer = await readFile(this.filePath);

      // Step 2: Extract text from DOCX
      const result = await mammoth.extractRawText({
        buffer: fileBuffer
      });

      // Step 3: Get extracted text
      const pageContent = result.value.trim();

      // Step 4: Create Document
      const document: Document = {
        pageContent,
        metadata: {
          source: path.basename(this.filePath),
          fileType: "docx"
        }
      };

      // Step 5: Return Document
      return [document];

    } catch (error) {
      if (error instanceof Error) {
        throw new Error(`Failed to load DOCX: ${error.message}`);
      }

      throw error;
    }
  }
}
 