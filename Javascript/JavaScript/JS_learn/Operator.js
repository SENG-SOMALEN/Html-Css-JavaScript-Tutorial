"use strict"

// assignment operator
// // add
// let a = 10;
// a += 20;   // a = a + 20
// console.log("a: ", a);
// // sub
// let b = 10;
// b -= 20; // b = b - 20
// console.log("b: ", b);
// // multi
// let c = 20;
// c *= 2; // c = c * 2
// console.log("c: ", c);
// //division
// let d = 10;
// d /= 5; // d = d / 5
// console.log("d :", d);
// //remainder
// let e = 10;
// e %= 3; // e = e % 3
// console.log("e: ", e );
// //expo
// let f = 10;
// f **= 2; // f = f * f
// console.log("f: ", f);

// Arithemetic Operator 
// addition
let g = 5;
let h = 10;
let result1 = g + h;
console.log("result1: ", result1);
// sub
let i = 10;
let j = 5;
let result2 = i - j;
console.log("resutl2: ", result2);
// multidition
let k = 10;
let l = 5;
let result3 = k* l;
console.log("result3: ", result3);
// division
let m = 20;
let n = 3;
let result4 = m / n;
console.log("result4: ", result4);
// remainder
let result5 = m % n;
console.log("result5: ", result5);

//increament by 1
let o = 1;
// ++o;
// console.log("O: ", o);
console.log("o: ", o++);
console.log("o: ", ++o);


//decreament by 1

let p = 2;
p--;
console.log("p: ", p);


// string operator

let str2 = "Camboida";
let str1 = "i am from";
console.log(str1 + " " + str2);

//Ternary Operator
let score = 75;
if (score >= 50 ) {
    console.log("Pass");
}else {
    console.log("fail");
}
let result = (score >= 50) ? "Pass" : "fail";
console.log (`You ${result} the exam`);

let a = 0;

if(a >= 0) {
    if (a == 0) {
        console.log("zero");
    }else {
        console.log("positive");
    }
}else {
    console.log("negative");
}

let result100 = (a >= 0) ? (a == 0) ? "zero" : "positive" : "negative";
console.log(`the number is ${result100} `);

