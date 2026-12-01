

let randomNum = Math.floor(Math.random() * 10 );
// console.log(randomNum); // from 0 to 9

let random = Math.floor(Math.random() * 10) +1; 
// console.log(random); // from 1 to 10 because (+1)


//ចង់បានលេខពី 5 ដល់ 15:
let min = 5;
let max = 15;
let Random = Math.floor(Math.random() * (max - min +1)) + min;
console.log(Random); // from 5 to 15