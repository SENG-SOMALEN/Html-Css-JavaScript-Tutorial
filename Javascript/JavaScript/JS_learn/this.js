// Keyword this ប្រើប្រាស់សម្រាប់បង្ហាញពីវត្ថុបច្ចប្បន្នដែលកំពុងអនុវត្ត function នៅក្នុងវត្ថុនេះ។
// វត្ថុនេះអាចមានទម្រង់និងអាចមានតម្លៃដែលត្រូវបានបញ្ជាក់ដោយប្រើ this ដើម្បីបង្ហាញតម្លៃនោះ។
// ឧទាហរណ៍មួយគឺជាការបង្ហាញពីឈ្មោះ និងអាយុនៃមនុស្ស។
// ឧទាហរណ៍នេះបង្ហាញពីឈ្មោះ និងអាយុនៃមនុស្ស
const person = {
    name: "malen",
    age: 25,
    greet () {
        console.log(`My name is ${this.name} and I am ${this.age} years old`)
    },
};
// person.greet(); // My name is malen and I am 25 years old

// ការប្រើ this ក្នុង function នៅក្នុង object នេះមានន័យថា this នៃ function នេះនឹងបង្ហាញតម្លៃនៃ object ដែលបានបញ្ជាក់ក្នុងករណីនេះគឺ person។
const arr = [1, 2, 3, 4, 5];
arr.forEach(function (value){
    console.log(this);
    console.log(value);
});
// ករណីនេះបង្ហាញតម្លៃនៃ this ដោយ window ព្រមទាំងនឹងតម្លៃនៃ value ដែលបានបញ្ជាក់ក្នុង forEach នេះ។
// តម្លៃនៃ this ដោយ window ព្រមទាំងនឹងតម្លៃនៃ value ដែលបានបញ្ជាក់ក្នុង forEach នេះ។