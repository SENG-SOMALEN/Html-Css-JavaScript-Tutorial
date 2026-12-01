"use strict";

// sync
// console.log("======== sync ======")
// console.log("start");
// console.log("content")
// console.log("end")
// const name = "Mirim";
// const greeting = `hello, my name is ${name}`;
// console.log(greeting);

// async
// console.log("======= async =========");
// console.log("start");
// setTimeout(()=>{
//     console.log("content")
// }, 2000)
// console.log("end");

// fech

const respone = fetch("http://127.0.0.1:5500/async/data/userData.json")
// conver json into javascript object
.then(res => res.json())
// conver success next store in respone agian
// this log check data
.then(respone => console.log(respone));
// this log check promise 
// console.log(respone)

