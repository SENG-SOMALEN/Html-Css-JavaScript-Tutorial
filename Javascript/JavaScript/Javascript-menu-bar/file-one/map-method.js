const newArray = [1, 2, 3, 4, 5];
const count = newArray.map((item=> {
    return item * 2;
}))
console.log(count);
// Output: [2, 4, 6, 8, 10]
// the map() method creates a new array populated with the results of calling a provided function on every element in the calling array.


