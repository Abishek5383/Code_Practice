 let library = "Zustand";
if (true) {
  var framework = "React";
    library="kechu";
}

console.log(framework); // Logs: "React - scope.js:7"
console.log(library);
   // Throws ReferenceError: library is not defined
var user = "Alice";
var user = "Bob"; // Works perfectly fine, updates the value

let admin = "Charlie";
admin = "Delta"; //
console.log(user);console.log(admin);

//3. Hoisting and the Temporal Dead Zone (TDZ)
//Both keywords are hoisted to the top of their scope, 
//but they handle initialization differently. 
//You can access a var before its declaration line and it will output undefined.
//Doing the same with let will completely crash your script.

console.log(x); // Logs: undefined
var x = 10;
let y = 20;
console.log(y); // Throws ReferenceError: Cannot access 'y - scope.js:26' before initialization


//STRING LITERALLS

let firstName = "John";
let lastName = "Doe";

// Combining strings using Template Literals
let greeting = `Hello, my name is ${firstName} ${lastName}`;
console.log(greeting); // Logs: "Hello, my name is John Doe. - scope.js:36"

