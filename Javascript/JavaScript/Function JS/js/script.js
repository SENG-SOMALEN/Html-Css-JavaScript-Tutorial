// function greeting() {
//     console.log("Hello, funtion");
// };

// calling function greeting();
// greeting();

// function fullName(frist, last) {
//     const sumName = frist + " " +last;
//     console.log(sumName);
// };
// fullName("Ma", "len");

// function greeting(name) {
//     console.log(`Goog morning ${name}`)
// };
// greeting("malen");
// // enter your name
// let yourName = prompt("enter your name: ");
// greeting(yourName);

// ======= default value
function sum(x = 2, y = 3) {
    return x + y;
};
// ===== calling function 
console.log(sum())
console.log(sum((10)))
console.log(sum((10, 20)))
