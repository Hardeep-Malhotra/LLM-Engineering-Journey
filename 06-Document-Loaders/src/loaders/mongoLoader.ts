
import { MongoClient, ObjectId } from "mongodb";
import type { Document } from "../types/document.js";
import { LoaderError } from "../utils/loaderError.js";

interface EmployeeRecord {
  _id: ObjectId;
  name: string;
  department: string;
  role: string;
}

export class MongoLoader {
  constructor(
    private uri: string,
    private dbName: string,
    private collectionName: string
  ) {}

  async load(): Promise<Document[]> {
    // Validate configuration
    if (!this.uri) {
      throw new LoaderError("MongoDB URI is missing", 400);
    }

    if (!this.dbName || !this.collectionName) {
      throw new LoaderError(
        "Database name or collection name is missing",
        400
      );
    }

    const client = new MongoClient(this.uri);

    try {
      // Connect to MongoDB
      await client.connect();

      const db = client.db(this.dbName);

      const collection = db.collection<EmployeeRecord>(
        this.collectionName
      );

      // Fetch records
      const records = await collection.find({}).toArray();

      // Validate and convert records
      const documents: Document[] = records.map((record) => {
        if (
          typeof record.name !== "string" ||
          typeof record.department !== "string" ||
          typeof record.role !== "string"
        ) {
          throw new LoaderError(
            `Invalid employee record: ${record._id}`,
            422
          );
        }

        return {
          pageContent: `Name: ${record.name}, Department: ${record.department}, Role: ${record.role}`,

          metadata: {
            source: "mongodb",
            recordId: record._id.toString(),
            department: record.department
          }
        };
      });

      return documents;

    } catch (error) {
      if (error instanceof LoaderError) {
        throw error;
      }

      throw new LoaderError(
        `MongoDB loading failed: ${
          error instanceof Error ? error.message : "Unknown error"
        }`
      );

    } finally {
      // Always close the connection
      await client.close();
    }
  }
}
