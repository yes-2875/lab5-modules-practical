// app.js
import multiply, { add, subtract, addAndLogUpper } from './mathModule.js';
import { toLowerCase, toUpperCase } from './stringModule.js';
import { findMax, reverseArray } from './arrayModule.js';


// Test mathModule exports
console.log("add(3, 5): " + add(3, 5)); // Test add function
console.log("subtract(3, 5): " + subtract(3, 5)); // Test subtract function
console.log("multiply(3, 5): " + multiply(3, 5)); // Test multiply function
console.log("addAndLogUpper(10, 20): " + addAndLogUpper(10, 20));
console.log();

// Test stringModule exports
console.log("toLowerCase(\"UPPERCASE not uppercase\"): " + toLowerCase("UPPERCASE not uppercase"));
console.log("toUpperCase(\"Hello World!\"): " + toUpperCase("Hello World!"));
console.log();

// Test arrayModule exports
console.log("Max of [5, 1, 4, 2, 3]: " + findMax([5, 1, 4, 2, 3]));
console.log("Reverse of [5, 4, 3, 2, 1]: " + reverseArray([5, 4, 3, 2, 1]));
console.log();

// PART 8 - Multiply max value in an array by another number with arrayModule
// then convert that result to uppercase using stringModule
const max = findMax([14, 25, 20, 39, 68, 41]);
console.log("Max of [14, 25, 20, 39, 68, 41]: " + max);

const otherNum = Math.floor(Math.random()*100);
const result = multiply(max, otherNum);
console.log(`${max} * ${otherNum} = ${result}`);
console.log(`${result} toUpperCase: ${ toUpperCase(result.toString() ) }`);