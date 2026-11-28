"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const jsonLoader_1 = require("./loaders/jsonLoader");
async function main() {
    // // Create TextLoader instance
    // const loader = new TextLoader("data/sample.txt");
    // // Load document
    // const documents = await loader.load();
    // // Print extracted documents
    // console.log("Loaded Documents:");
    // console.log(JSON.stringify(documents, null, 2));
    // const loader = new PDFLoader("data/company-policy.pdf");
    // const document = await loader.load();
    // console.log("Loaded PDF Document:");
    // console.log(JSON.stringify(document, null, 2));
    // const loader = new DirectoryLoader("data");
    // const documents = await loader.load();
    // console.log("Loaded Directory Documents:");
    // console.log("Total Documents:", documents.length);
    // console.log(JSON.stringify(documents, null, 2));
    // const loader = new CSVLoader("data/employees.csv");
    // const documents = await loader.load();
    // console.log("Loaded CSV Documents:");
    // console.log("Total Documents : ", documents.length);
    // console.log(JSON.stringify(documents, null, 2));
    const loader = new jsonLoader_1.JSONLoader("data/employees.json");
    const documents = await loader.load();
    console.log("Loaded JSON Documents:");
    console.log("Total Documents:", documents.length);
    console.log(JSON.stringify(documents, null, 2));
}
// Execute main function
main().catch((error) => {
    console.error("Application Error:", error.message);
});
