// forEach method in JavaScript
// The forEach() method executes a provided function once for each array element.
// It is a method of the Array prototype and is used to iterate over elements in an array.
// The forEach() method does not return a new array, it simply executes the provided function for each element in the array.
// const names = ["laza", "kiki", "leo", "miki", "sasa"];
// names.forEach(function(item, index, array) {
//     console.log(item)
// });


// let sum = 0;
// const numbers = [1, 2, 3, 4, 5];
// numbers.forEach(function(item) {
//     sum = sum + item;
//     console.log(sum);
// })

// const leck = [1, 2, 3, 4, 5];
// leck.forEach(function(item, index, arr){
//     arr[index] = item * 2;
//     console.log(arr[index])
// })



function delay(func, waitTime){
    setTimeout(func, waitTime);
}
delay(()=>{
    console.log('work');
}, 3000)