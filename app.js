// app.js
import multiply, {add, subtract} from './mathModule.js';
import {toLowerCase, toUpperCase} from './stringModule.js';
import {findMax, reverseArray} from './arrayModule.js';

console.log("add(3, 5): " + add(3, 5)); // Test add function
console.log("subtract(3, 5): " + subtract(3, 5)); // Test subtract function
console.log("multiply(3, 5): " + multiply(3, 5)); // Test multiply function

// Test stringModule exports
console.log("toLowerCase(\"UPPERCASE not uppercase\"): " + toLowerCase("UPPERCASE not uppercase"));
console.log("toUpperCase(\"Hello World!\"): " + toUpperCase("Hello World!"));

// Test arrayModule exports
console.log("Max of [5, 1, 4, 2, 3]: " + findMax([5, 1, 4, 2, 3]));
console.log("Reverse of [5, 4, 3, 2, 1]: " + reverseArray([5, 4, 3, 2, 1]));
