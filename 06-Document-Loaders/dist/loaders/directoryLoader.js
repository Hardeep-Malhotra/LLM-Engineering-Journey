"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.DirectoryLoader = void 0;
const promises_1 = require("node:fs/promises");
const node_path_1 = __importDefault(require("node:path"));
const textLoader_js_1 = require("./textLoader.js");
const pdfLoader_js_1 = require("./pdfLoader.js");
class DirectoryLoader {
    directoryPath;
    constructor(directoryPath) {
        this.directoryPath = directoryPath;
    }
    async load() {
        try {
            // Step 1: Read all entries from directory
            const entries = await (0, promises_1.readdir)(this.directoryPath, {
                withFileTypes: true
            });
            // Step 2: Create an empty Documents array
            const documents = [];
            // Step 3: Process every entry
            for (const entry of entries) {
                // Ignore folders for now
                if (!entry.isFile()) {
                    continue;
                }
                const filePath = node_path_1.default.join(this.directoryPath, entry.name);
                // Step 4: Identify file extension
                const extension = node_path_1.default.extname(entry.name).toLowerCase();
                let fileDocuments = [];
                // Step 5: Select appropriate loader
                if (extension === ".txt") {
                    const loader = new textLoader_js_1.TextLoader(filePath);
                    fileDocuments = await loader.load();
                }
                else if (extension === ".pdf") {
                    const loader = new pdfLoader_js_1.PDFLoader(filePath);
                    fileDocuments = await loader.load();
                }
                else {
                    continue;
                }
                // Step 6: Combine documents
                documents.push(...fileDocuments);
            }
            // Step 7: Return all documents
            return documents;
        }
        catch (error) {
            if (error instanceof Error) {
                throw new Error(`Failed to load directory: ${error.message}`);
            }
            throw error;
        }
    }
}
exports.DirectoryLoader = DirectoryLoader;
