export interface Document {
  pageContent: string;

  metadata: {
    source: string;
    heading: string | null;
    parentHeading: string | null;
  };
}
