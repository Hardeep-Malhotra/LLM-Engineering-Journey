"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TextLoader = void 0;
const promises_1 = require("node:fs/promises");
const node_path_1 = __importDefault(require("node:path"));
class TextLoader {
    filePath;
    constructor(filePath) {
        this.filePath = filePath;
    }
    async load() {
        try {
            // Read the text file
            const content = await (0, promises_1.readFile)(this.filePath, "utf-8");
            // Create a Document object
            const document = {
                pageContent: content,
                metadata: {
                    source: node_path_1.default.basename(this.filePath),
                    fileType: "txt"
                }
            };
            // Return documents as an array
            return [document];
        }
        catch (error) {
            if (error instanceof Error) {
                throw new Error(`Failed to load text file: ${error.message}`);
            }
            throw error;
        }
    }
}
exports.TextLoader = TextLoader;
