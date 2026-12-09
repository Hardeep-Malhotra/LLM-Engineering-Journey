"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CSVLoader = void 0;
const promises_1 = require("node:fs/promises");
const node_path_1 = __importDefault(require("node:path"));
const sync_1 = require("csv-parse/sync");
class CSVLoader {
    filePath;
    constructor(filePath) {
        this.filePath = filePath;
    }
    async load() {
        try {
            // Step 1: Read CSV file
            const content = await (0, promises_1.readFile)(this.filePath, "utf-8");
            // Step 2: Parse CSV data
            const records = (0, sync_1.parse)(content, {
                columns: true,
                skip_empty_lines: true,
                trim: true
            });
            // Step 3: Convert each row into a Document
            const documents = records.map((record, index) => {
                const pageContent = Object.entries(record)
                    .map(([key, value]) => `${key}: ${value}`)
                    .join(", ");
                const document = {
                    pageContent,
                    metadata: {
                        source: node_path_1.default.basename(this.filePath),
                        fileType: "csv",
                        rowNumber: index + 1
                    }
                };
                return document;
            });
            // Step 4: Return all documents
            return documents;
        }
        catch (error) {
            if (error instanceof Error) {
                throw new Error(`Failed to load CSV: ${error.message}`);
            }
            throw error;
        }
    }
}
exports.CSVLoader = CSVLoader;
