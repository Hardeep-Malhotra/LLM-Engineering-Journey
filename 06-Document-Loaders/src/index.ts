 
import "dotenv/config";

// ============================================
// 1. TEXT DOCUMENT LOADER
// ============================================
// import { TextLoader } from "./loaders/textLoader.js";

// ============================================
// 2. PDF DOCUMENT LOADER
// ============================================
// import { PDFLoader } from "./loaders/pdfLoader.js";

// ============================================
// 3. DIRECTORY DOCUMENT LOADER
// ============================================
// import { DirectoryLoader } from "./loaders/directoryLoader.js";

// ============================================
// 4. CSV DOCUMENT LOADER
// ============================================
// import { CSVLoader } from "./loaders/csvLoader.js";

// ============================================
// 5. JSON DOCUMENT LOADER
// ============================================
// import { JSONLoader } from "./loaders/jsonLoader.js";

// ============================================
// 6. WEB DOCUMENT LOADER
// ============================================
// import { WebLoader } from "./loaders/webLoader.js";

// ============================================
// 7. DOCX DOCUMENT LOADER
// ============================================
// import { DOCXLoader } from "./loaders/docxLoader.js";

// ============================================
// 8. CUSTOM API DOCUMENT LOADER
// ============================================
import { CustomLoader } from "./loaders/customLoader.js";

// ============================================
// 9. CUSTOM MONGODB DOCUMENT LOADER
// ============================================
// import { MongoLoader } from "./loaders/mongoLoader.js";

async function main() {

  // ============================================
  // 1. TEXT DOCUMENT LOADER
  // ============================================
  /*
  const loader = new TextLoader("data/sample.txt");
  const documents = await loader.load();

  console.log("Loaded Text Documents:");
  console.log(JSON.stringify(documents, null, 2));
  */


  // ============================================
  // 2. PDF DOCUMENT LOADER
  // ============================================
  /*
  const loader = new PDFLoader("data/company-policy.pdf");
  const documents = await loader.load();

  console.log("Loaded PDF Documents:");
  console.log(JSON.stringify(documents, null, 2));
  */


  // ============================================
  // 3. DIRECTORY DOCUMENT LOADER
  // ============================================
  /*
  const loader = new DirectoryLoader("data");
  const documents = await loader.load();

  console.log("Loaded Directory Documents:");
  console.log("Total Documents:", documents.length);
  console.log(JSON.stringify(documents, null, 2));
  */


  // ============================================
  // 4. CSV DOCUMENT LOADER
  // ============================================
  /*
  const loader = new CSVLoader("data/employees.csv");
  const documents = await loader.load();

  console.log("Loaded CSV Documents:");
  console.log("Total Documents:", documents.length);
  console.log(JSON.stringify(documents, null, 2));
  */


  // ============================================
  // 5. JSON DOCUMENT LOADER
  // ============================================
  /*
  const loader = new JSONLoader("data/employees.json");
  const documents = await loader.load();

  console.log("Loaded JSON Documents:");
  console.log("Total Documents:", documents.length);
  console.log(JSON.stringify(documents, null, 2));
  */


  // ============================================
  // 6. WEB DOCUMENT LOADER
  // ============================================
  /*
  const urls = [
    "https://example.com",
    "https://www.iana.org/domains/reserved"
  ];

  const loader = new WebLoader(urls);
  const documents = await loader.load();

  console.log("Loaded Web Documents:");
  console.log("Total Documents:", documents.length);
  console.log(JSON.stringify(documents, null, 2));
  */


  // ============================================
  // 7. DOCX DOCUMENT LOADER
  // ============================================
  /*
  const loader = new DOCXLoader("data/company-policy.docx");
  const documents = await loader.load();

  console.log("Loaded DOCX Documents:");
  console.log("Total Documents:", documents.length);
  console.log(JSON.stringify(documents, null, 2));
  */


  // ============================================
  // 8. CUSTOM API DOCUMENT LOADER
  // ============================================
  const apiLoader = new CustomLoader(
    "https://jsonplaceholder.typicode.com/users"
  );

  const apiDocuments = await apiLoader.load();

  console.log("Custom API Loader Results:");
  console.log("Total Documents:", apiDocuments.length);
  console.log(JSON.stringify(apiDocuments, null, 2));


  // ============================================
  // 9. CUSTOM MONGODB DOCUMENT LOADER
  // ============================================
  /*
  const uri = process.env.MONGODB_URI;

  const loader = new MongoLoader(
    uri ?? "",
    "rag_database",
    "employees"
  );

  const documents = await loader.load();

  console.log("MongoDB Loader Results:");
  console.log("Total Documents:", documents.length);
  console.log(JSON.stringify(documents, null, 2));
  */

}

// ============================================
// APPLICATION ENTRY POINT
// ============================================

main().catch((error) => {
  console.error("Application Error:", error.message);
});
