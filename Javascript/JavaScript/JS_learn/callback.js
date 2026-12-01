// const callbakME = (name, callbakc) => {
//     console.log(`My name is ${name}`);
//     callbakc();
// }
// const callbakME2 = () =>{
//     console.log("I am a callbakc function2");
// }
// callbakME("Malen",callbakME2);

function user(name, callback) {
    console.log(`My name is ${name}`);
    callback();
}

function print() {
    console.log("I am a callback function");
}

user("Malen", print) // My name is Malen