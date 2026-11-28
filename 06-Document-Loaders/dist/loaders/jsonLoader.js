"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.JSONLoader = void 0;
const promises_1 = require("node:fs/promises");
const node_path_1 = __importDefault(require("node:path"));
class JSONLoader {
    filePath;
    constructor(filePath) {
        this.filePath = filePath;
    }
    async load() {
        try {
            // Step 1: Read JSON file
            const content = await (0, promises_1.readFile)(this.filePath, "utf-8");
            // Step 2: Parse JSON string into JavaScript data
            const records = JSON.parse(content);
            // Step 3: Convert each record into a Document
            const documents = records.map((record, index) => {
                const pageContent = Object.entries(record)
                    .map(([key, value]) => `${key}: ${String(value)}`)
                    .join(", ");
                return {
                    pageContent,
                    metadata: {
                        source: node_path_1.default.basename(this.filePath),
                        fileType: "json",
                        recordNumber: index + 1
                    }
                };
            });
            // Step 4: Return Documents
            return documents;
        }
        catch (error) {
            if (error instanceof Error) {
                throw new Error(`Failed to load JSON: ${error.message}`);
            }
            throw error;
        }
    }
}
exports.JSONLoader = JSONLoader;
