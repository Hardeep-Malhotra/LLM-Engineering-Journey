
import * as cheerio from "cheerio";

import type { Document } from "../types/document.js";

export class WebLoader {
  constructor(private urls: string[]) {}

  async load(): Promise<Document[]> {
    try {
      // Step 1: Store all documents
      const documents: Document[] = [];

      // Step 2: Process each URL
      for (const url of this.urls) {

        // Fetch webpage
        const response = await fetch(url);

        if (!response.ok) {
          throw new Error(`HTTP Error ${response.status}: ${url}`);
        }

        // Get HTML
        const html = await response.text();

        // Parse HTML
        const $ = cheerio.load(html);

        // Remove unnecessary elements
        $("script, style, nav, footer, header").remove();

        // Extract clean text
        const pageContent = $("body")
          .text()
          .replace(/\s+/g, " ")
          .trim();

        // Create Document
        const document: Document = {
          pageContent,
          metadata: {
            source: url,
            fileType: "web"
          }
        };

        // Store Document
        documents.push(document);
      }

      // Step 3: Return all documents
      return documents;

    } catch (error) {
      if (error instanceof Error) {
        throw new Error(`Failed to load webpages: ${error.message}`);
      }

      throw error;
    }
  }
}
