
export interface MarkdownChunk {
  pageContent: string;

  metadata: {
    sourceType: "markdown";
    headingPath: string[];
    headingLevel: number | null;
    chunkIndex: number;
  };
}
