let arr=[10,20,30,40,50];
let b=[];
let k=0;
for(let i=arr.length-1;i>=0;i--){
    b.push(arr.pop());
    
}
console.log(b.join(" "));