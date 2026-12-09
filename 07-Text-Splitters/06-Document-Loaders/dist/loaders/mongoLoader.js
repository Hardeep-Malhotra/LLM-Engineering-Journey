"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MongoLoader = void 0;
const mongodb_1 = require("mongodb");
const loaderError_js_1 = require("../utils/loaderError.js");
class MongoLoader {
    uri;
    dbName;
    collectionName;
    constructor(uri, dbName, collectionName) {
        this.uri = uri;
        this.dbName = dbName;
        this.collectionName = collectionName;
    }
    async load() {
        // Validate configuration
        if (!this.uri) {
            throw new loaderError_js_1.LoaderError("MongoDB URI is missing", 400);
        }
        if (!this.dbName || !this.collectionName) {
            throw new loaderError_js_1.LoaderError("Database name or collection name is missing", 400);
        }
        const client = new mongodb_1.MongoClient(this.uri);
        try {
            // Connect to MongoDB
            await client.connect();
            const db = client.db(this.dbName);
            const collection = db.collection(this.collectionName);
            // Fetch records
            const records = await collection.find({}).toArray();
            // Validate and convert records
            const documents = records.map((record) => {
                if (typeof record.name !== "string" ||
                    typeof record.department !== "string" ||
                    typeof record.role !== "string") {
                    throw new loaderError_js_1.LoaderError(`Invalid employee record: ${record._id}`, 422);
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
        }
        catch (error) {
            if (error instanceof loaderError_js_1.LoaderError) {
                throw error;
            }
            throw new loaderError_js_1.LoaderError(`MongoDB loading failed: ${error instanceof Error ? error.message : "Unknown error"}`);
        }
        finally {
            // Always close the connection
            await client.close();
        }
    }
}
exports.MongoLoader = MongoLoader;
