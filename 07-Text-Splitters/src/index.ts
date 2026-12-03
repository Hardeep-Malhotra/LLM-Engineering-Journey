// import { characterSplitter } from "./splitters/characterSplitter";
// import { tokenSplitter } from "./splitters/tokenSplitter";


// import { recursiveCharacterSplitter } from "./splitters/recursiveCharacterSplitter.js";


import { markdownSplitter } from "./splitters/markdownSplitter.js";

const markdownText = `
# Node.js

Node.js is a JavaScript runtime built on Chrome's V8 engine.

## Features

Node.js supports asynchronous programming.
It uses an event-driven architecture.

## Modules

Node.js provides several built-in modules.

### HTTP Module

The HTTP module helps create HTTP servers.

### File System Module

The File System module helps interact with files.
`;

const chunks = markdownSplitter(
  markdownText,
  100,
  20
);

console.log("\nMarkdown Chunks:\n");

chunks.forEach((chunk, index) => {
  console.log({
    chunkNumber: index + 1,
    content: chunk.pageContent,
    length: chunk.pageContent.length,
    metadata: chunk.metadata
  });

  console.log("-------------------------");
});