
import path from "node:path";
import * as cheerio from "cheerio";

import type { Document } from "../types/document.js";

export class WebLoader {
  constructor(private url: string) {}

  async load(): Promise<Document[]> {
    try {
      // Step 1: Fetch webpage
      const response = await fetch(this.url);

      if (!response.ok) {
        throw new Error(`HTTP Error: ${response.status}`);
      }

      // Step 2: Get HTML content
      const html = await response.text();

      // Step 3: Parse HTML
      const $ = cheerio.load(html);

      // Step 4: Remove unnecessary elements
      $("script, style, nav, footer, header").remove();

      // Step 5: Extract useful text
      const pageContent = $("body").text()
        .replace(/\s+/g, " ")
        .trim();

      // Step 6: Create Document
      const document: Document = {
        pageContent,
        metadata: {
          source: this.url,
          fileType: "web"
        }
      };

      // Step 7: Return Document
      return [document];

    } catch (error) {
      if (error instanceof Error) {
        throw new Error(`Failed to load webpage: ${error.message}`);
      }

      throw error;
    }
  }
}
