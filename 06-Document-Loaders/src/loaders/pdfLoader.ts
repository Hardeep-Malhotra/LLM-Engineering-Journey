import { readFile } from "node:fs/promises";
import path from "node:path";

import {
  getDocument
} from "pdfjs-dist/legacy/build/pdf.mjs";

import type { Document } from "../types/document.js";
export class PDFLoader {
  constructor(private filePath: string) {}

  async load(): Promise<Document[]> {
    try {
      // Step 1: Read PDF file
      const fileBuffer = await readFile(this.filePath);

      // Step 2: Load PDF using PDF.js
      const loadingTask = getDocument({
        data: new Uint8Array(fileBuffer)
      });

      const pdf = await loadingTask.promise;

      const documents: Document[] = [];

      // Step 3: Extract text from every page
      for (let pageNumber = 1; pageNumber <= pdf.numPages; pageNumber++) {
        const page = await pdf.getPage(pageNumber);

        const textContent = await page.getTextContent();

        const pageText = textContent.items
          .map((item) => ("str" in item ? item.str : ""))
          .join(" ");

        // Step 4: Create Document object
        const document: Document = {
          pageContent: pageText,
          metadata: {
            source: path.basename(this.filePath),
            fileType: "pdf",
            pageNumber: pageNumber,
            totalPages: pdf.numPages
          }
        };

        documents.push(document);
      }

      // Step 5: Return all page documents
      return documents;

    } catch (error) {
      if (error instanceof Error) {
        throw new Error(`Failed to load PDF: ${error.message}`);
      }

      throw error;
    }
  }
}