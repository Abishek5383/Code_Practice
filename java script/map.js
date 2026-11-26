const numbers =[30,40,50];
const tripled = numbers.map(ak => ak*2);

console.log(tripled); // Logs: [30, 60, 90]
let v=numbers.concat(tripled);
console.log(v);