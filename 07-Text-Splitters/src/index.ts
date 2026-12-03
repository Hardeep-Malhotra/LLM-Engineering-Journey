import { characterSplitter } from "./splitters/characterSplitter";



const chunks = characterSplitter("HELLO", 5, 0);


console.log(chunks)