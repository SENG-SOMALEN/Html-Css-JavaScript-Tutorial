// ====> Destructuring ប្រើប្រាស់សម្រាប់ស្រង់យកតម្លៃចេញពីវត្ថុ ឬ អារេទៅជាអថេរដាច់ដោយឡែកទៅក្នុងអថេរនីមួយៗ។
// ឧទាហរណ៍បង្ហាញខាងក្រោមបង្ហាញអថេរនីមួយៗដែលបានយកចេញពីវត្ថុ person ដោយប្រើប្រាស់ destructuring
// ដូចគ្នានេះ { name, age } = person; ដែល name និង age ជាអថេរដែលយកចេញពីវត្ថុ person ដោយប្រើប្រាស់ destructuring
// ដូចគ្នានេះទទួលបានតម្លៃរបស់វា។



// ឧទាហរណ៍ទី១
// const person = {name: "Malen", age: 25};
// const { name, age } = person;
// console.log(name, age); // Malen 25

// ឧទាហរណ៍ទី២
const myarr = ["Malen", 25];
const [name, age] = myarr;
console.log(name, age); // Malen 25