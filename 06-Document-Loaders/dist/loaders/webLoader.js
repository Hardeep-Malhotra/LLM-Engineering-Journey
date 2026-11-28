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
    url;
    constructor(url) {
        this.url = url;
    }
    async load() {
        try {
            // Step 1: Fetch webpage
            const response = await fetch(this.url);
            if (!response.ok) {
                throw new Error(`HTTP Error: ${response.status}`);
            }
            // Step 2: Get HTML content
            const html = await response.text();
            // Step 3: Parse HTML
            const $ = cheerio.load(html);
            // Step 4: Remove unnecessary elements
            $("script, style, nav, footer, header").remove();
            // Step 5: Extract useful text
            const pageContent = $("body").text()
                .replace(/\s+/g, " ")
                .trim();
            // Step 6: Create Document
            const document = {
                pageContent,
                metadata: {
                    source: this.url,
                    fileType: "web"
                }
            };
            // Step 7: Return Document
            return [document];
        }
        catch (error) {
            if (error instanceof Error) {
                throw new Error(`Failed to load webpage: ${error.message}`);
            }
            throw error;
        }
    }
}
exports.WebLoader = WebLoader;
