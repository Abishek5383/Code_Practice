function cal(firstName,lastName,...roll){
    console.log(`student ${firstName} ${lastName}\nRoll: ${roll} - restSpread.js:2`);

}
cal("chita","S.R",200,345,455);

let a=[200,300];
let b=[400,500];
let c=[...a,...b];
console.log(c);

// 1. Create two objects
const user = { name: "Alex", role: "Developer" };
const details = { age: 26, city: "London" };

// 2. Combine them into a single variable
const combined = { ...user, ...details };

console.log(combined);
