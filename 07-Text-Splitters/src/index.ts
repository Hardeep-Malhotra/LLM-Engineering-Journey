// import { characterSplitter } from "./splitters/characterSplitter";
// import { tokenSplitter } from "./splitters/tokenSplitter";


import { recursiveCharacterSplitter } from "./splitters/recursiveCharacterSplitter.js";

const text = `Node.js is a JavaScript runtime.

It uses the V8 engine.

It is used to build backend applications.`;

const chunks = recursiveCharacterSplitter(
  text,
  50,
  10
);

console.log(chunks);

chunks.forEach((chunk, index) => {
  console.log({
    chunkNumber: index + 1,
    content: chunk,
    length: chunk.length
  });
});
