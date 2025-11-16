// app.js
import multiply, {add, subtract} from './mathModule.js';
import {toLowerCase, toUpperCase} from './stringModule.js';

console.log("add(3, 5): " + add(3, 5)); // Test add function
console.log("subtract(3, 5): " + subtract(3, 5)); // Test subtract function

console.log("toLowerCase(\"UPPERCASE not uppercase\"): " + toLowerCase("UPPERCASE not uppercase"));
console.log("toUpperCase(\"Hello World!\"): " + toUpperCase("Hello World!"));