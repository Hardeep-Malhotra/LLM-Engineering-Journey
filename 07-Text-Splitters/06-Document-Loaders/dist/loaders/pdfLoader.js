"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PDFLoader = void 0;
const promises_1 = require("node:fs/promises");
const node_path_1 = __importDefault(require("node:path"));
const pdf_mjs_1 = require("pdfjs-dist/legacy/build/pdf.mjs");
class PDFLoader {
    filePath;
    constructor(filePath) {
        this.filePath = filePath;
    }
    async load() {
        try {
            // Step 1: Read PDF file
            const fileBuffer = await (0, promises_1.readFile)(this.filePath);
            // Step 2: Load PDF using PDF.js
            const loadingTask = (0, pdf_mjs_1.getDocument)({
                data: new Uint8Array(fileBuffer)
            });
            const pdf = await loadingTask.promise;
            const documents = [];
            // Step 3: Extract text from every page
            for (let pageNumber = 1; pageNumber <= pdf.numPages; pageNumber++) {
                const page = await pdf.getPage(pageNumber);
                const textContent = await page.getTextContent();
                const pageText = textContent.items
                    .map((item) => ("str" in item ? item.str : ""))
                    .join(" ");
                // Step 4: Create Document object
                const document = {
                    pageContent: pageText,
                    metadata: {
                        source: node_path_1.default.basename(this.filePath),
                        fileType: "pdf",
                        pageNumber: pageNumber,
                        totalPages: pdf.numPages
                    }
                };
                documents.push(document);
            }
            // Step 5: Return all page documents
            return documents;
        }
        catch (error) {
            if (error instanceof Error) {
                throw new Error(`Failed to load PDF: ${error.message}`);
            }
            throw error;
        }
    }
}
exports.PDFLoader = PDFLoader;
