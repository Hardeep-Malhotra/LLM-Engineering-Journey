"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
require("dotenv/config");
const mongoLoader_js_1 = require("./loaders/mongoLoader.js");
async function main() {
    const uri = process.env.MONGODB_URI;
    const loader = new mongoLoader_js_1.MongoLoader(uri ?? "", "rag_database", "employees");
    const documents = await loader.load();
    console.log("MongoDB Loader Results:");
    console.log("Total Documents:", documents.length);
    console.log(JSON.stringify(documents, null, 2));
}
main().catch((error) => {
    console.error("Application Error:", error.message);
});
