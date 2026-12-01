"use strict";
const displayEl = document.getElementById("display");

function appendToDisplay(input){
    displayEl.value += input;
};

function clearDisplay(){
    displayEl.value = "0";
};

function calculate(){
    try {
        displayEl.value = eval(displayEl.value)
    }
    catch (error) {
        displayEl.value = "Error"
    }
};

// function deleteLast(){
//     displayEl.value = displayEl.value.slice(0, -1)
// };
