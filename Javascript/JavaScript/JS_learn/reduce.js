// ====> Reduce ប្រើប្រាស់សម្រាប់បូកធាតុទាំងអស់របស់អារេឲទៅជាតម្លៃតែមួយ។
// ឧទាហរណ៍ខាងក្រោមបូកធាតុទាំងអស់របស់អារេឲទៅជាតម្លៃតែមួយ។

// ឧទាហរណ៍ទី១
// const arr = [1, 2, 3, 4, 5];
// const sum = arr.reduce((total, number) => total + number, 0);
// console.log(sum); // 15

// ឧទាហរណ៍ទី២
// const arr = [1, 2, 3, 4, 5];
// const sum = arr.reduce((total, number) => total + number, 10);
// console.log(sum); // 25

// ឧទាហរណ៍ទី៣
// const arr = [1, 2, 3, 4, 5];
// const sum = arr.reduce((total, number) => total + number);
// console.log(sum); // 15

// ឧទាហរណ៍ទី៤
// const arr = [1, 2, 3, 4, 5];
// const sum = arr.reduce((total, number) => total + number, 5);
// console.log(sum); // 20

// ឧទាហរណ៍ទី៥
// const arr = [1, 2, 3, 4, 5];
// const sum = arr.reduce((total, number) => total + number, 10);
// console.log(sum); // 25

// ឧទាហរណ៍ទី៦
const mySet = new Set([1, 2, 3, 4, 5]);
const sum = [...mySet].reduce((total, number) => total + number, 0);
console.log(sum); // 15

// ឧទាហរណ៍ទី៧
const myArr = ["my", "name", "is", "sok", "vichet"];
const myString = myArr.reduce((total, word) => total + " " + word, "");
console.log(myString); // my name is sok vichet

