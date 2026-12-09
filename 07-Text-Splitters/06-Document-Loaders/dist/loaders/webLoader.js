"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.WebLoader = void 0;
const cheerio = __importStar(require("cheerio"));
class WebLoader {
    urls;
    constructor(urls) {
        this.urls = urls;
    }
    async load() {
        try {
            // Step 1: Store all documents
            const documents = [];
            // Step 2: Process each URL
            for (const url of this.urls) {
                // Fetch webpage
                const response = await fetch(url);
                if (!response.ok) {
                    throw new Error(`HTTP Error ${response.status}: ${url}`);
                }
                // Get HTML
                const html = await response.text();
                // Parse HTML
                const $ = cheerio.load(html);
                // Remove unnecessary elements
                $("script, style, nav, footer, header").remove();
                // Extract clean text
                const pageContent = $("body")
                    .text()
                    .replace(/\s+/g, " ")
                    .trim();
                // Create Document
                const document = {
                    pageContent,
                    metadata: {
                        source: url,
                        fileType: "web"
                    }
                };
                // Store Document
                documents.push(document);
            }
            // Step 3: Return all documents
            return documents;
        }
        catch (error) {
            if (error instanceof Error) {
                throw new Error(`Failed to load webpages: ${error.message}`);
            }
            throw error;
        }
    }
}
exports.WebLoader = WebLoader;
