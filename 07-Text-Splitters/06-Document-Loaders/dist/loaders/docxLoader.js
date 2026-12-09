"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.DOCXLoader = void 0;
const promises_1 = require("node:fs/promises");
const node_path_1 = __importDefault(require("node:path"));
const mammoth_1 = __importDefault(require("mammoth"));
class DOCXLoader {
    filePath;
    constructor(filePath) {
        this.filePath = filePath;
    }
    async load() {
        try {
            // Step 1: Read DOCX file
            const fileBuffer = await (0, promises_1.readFile)(this.filePath);
            // Step 2: Extract text from DOCX
            const result = await mammoth_1.default.extractRawText({
                buffer: fileBuffer
            });
            // Step 3: Get extracted text
            const pageContent = result.value.trim();
            // Step 4: Create Document
            const document = {
                pageContent,
                metadata: {
                    source: node_path_1.default.basename(this.filePath),
                    fileType: "docx"
                }
            };
            // Step 5: Return Document
            return [document];
        }
        catch (error) {
            if (error instanceof Error) {
                throw new Error(`Failed to load DOCX: ${error.message}`);
            }
            throw error;
        }
    }
}
exports.DOCXLoader = DOCXLoader;
