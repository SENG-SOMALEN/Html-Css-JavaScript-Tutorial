"use strict";

// DOM
const inputValue = document.getElementById("input-value");
const buttonAdd = document.getElementById("button-submit");
const container = document.getElementById("container");


// button event
buttonAdd.addEventListener("click", ()=>{
    checkIfstatment();
});

// enter key event
inputValue.addEventListener("keypress", (even)=>{
    if (even.key === "Enter") {
        checkIfstatment();
    }
});

container.addEventListener("click", (event)=>{
    // Delete Button
    if (event.target.classList.contains('delete-btn')) {
        event.target.closest('section').remove();
    }
    
    // Done Button
    if (event.target.classList.contains('done-btn')) {
        const section = event.target.closest('section');
        section.style.backgroundColor = '#d1fae5';
        section.style.textDecoration = 'line-through';
        event.target.style.opacity = '0.5';
    }
});

// if statement value
function checkIfstatment() {
    const value = inputValue.value.trim();
    if (value !== "" && isNaN(value)) {
        container.innerHTML += cardRender(value);
        inputValue.value = "";
    }
    else {
        alert ("Please enter a string name");
    }
};

// card fun
function cardRender(data) {
    return `
            <section class="flex justify-between px-2 py-1 mb-2 hover:bg-blue-100 transition duration-300 ease-in-out">
                <h2>${data}</h2>
                <div class="flex">
                    <img class="done-btn" width="28" height="48" src="https://img.icons8.com/color/48/ok--v1.png" alt="ok--v1" class="cursor-pointer mr-2"/>
                    <img class="delete-btn" width="28" height="48" src="https://img.icons8.com/color/48/cancel--v1.png" alt="cancel--v1" class="cursor-pointer" />
                </div>
            </section>
    `;
};