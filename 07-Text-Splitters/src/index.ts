// import { characterSplitter } from "./splitters/characterSplitter";



import { tokenSplitter } from "./splitters/tokenSplitter";
const chunks = tokenSplitter("ABCEDFGHIJKLOMNOPQRSTUVWXYZ", 3, 2);


console.log(chunks)