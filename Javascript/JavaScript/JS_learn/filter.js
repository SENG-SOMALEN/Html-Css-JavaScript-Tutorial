// ====> Filter ប្រើសម្រាប់ដាក់លក្ខខណ្ឌឲ Array ចង់យកធាតុណាមួយនៃអារេចេញ 
//       ត្រូវតែដាក់លក្ខខណ្ឌ (filter) ឲវាជាក់លាក់ ។
//       ឧទាហរណ៍ បើយើងចង់យកធាតុដែលមានតម្លៃគណនីចុងក្រោយគឺត្រូវប្រើ filter ។
//       ឧទាហរណ៍ បើយើងមាន Array ដូចខាងក្រោម
//       const arr = [1, 2, 3, 4, 5];
//       យើងចង់យកធាតុណាមួយដែលមានតម្លៃគណនីជាគណនីគត់គឺត្រូវប្រើ filter ។


const arr = [1, 2, 3, 4, 5];
// const evenarr = arr.filter(number => number % 2 === 0);
const oddarr = arr.filter(number => number % 2 !== 0);
// console.log(evenarr); // [2, 4]
console.log(oddarr); // [1, 3, 5]

const arr2 = [1, 2, 3, 4, 5];
const multiple = arr2.map(number => number * 2).filter(number => number % 2 === 0);
console