  let library = "Zustand";

if (true) {
  var framework = "React";
   library = "Zus";
  //console.log(library);
}

console.log(framework); // Logs: "React - demo.js:9"
console.log(library);   // Throws ReferenceE

//###############################################################################

var n = 5;
console.log(n);

var n = 20; // reassigning is allowed
console.log(n);

let sym = 'unique';
console.log(sym);
let o=Number.MAX_SAFE_INTEGER;
console.log(o);


let x = 5;

console.log(+x);
console.log(-x);

console.log(++x);
console.log(--x);
console.log(!x);


const obj = { name: "Aman", address: { city: "Delhi" } };
console.log(obj.address?.city);
console.log(obj.contact?.phone);

// Creating an Array and Initializing with Values
let a = ["HTML", "CSS", "JS"];

// Convert array ot String
console.log(a.join(""));

const a1 = ["Apple", "Banana", "Cherry"];
const res = a1.values();

for (const value of res) {
    console.log(value);
}