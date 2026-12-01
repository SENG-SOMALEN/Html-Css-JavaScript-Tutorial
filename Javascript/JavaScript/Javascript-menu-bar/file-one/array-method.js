const salary = [1000, 2000, 3000, 4000, 5000];
const salary2 = [6000, 7000, 8000];
salary.pop() // Removes the last element from the array
// console.log(salary); 
// Output: [1000, 2000, 3000, 4000]
salary.shift() // Removes the first element from the array
// console.log(salary);
// Output: [2000, 3000, 4000]
salary.unshift(1500) // Insert an element at the front of the array
// console.log(salary)
// Output: [1500, 2000, 3000, 4000]
const new_array = salary.concat(salary2) // Combines two arrays into one
console.log(new_array.toString());
// Output: 1500,2000,3000,4000,6000,7000,8000






//="joins" the elements of the array into a string
// console.log(salary.join("-"))
// Output: "1000-2000-3000-4000"
