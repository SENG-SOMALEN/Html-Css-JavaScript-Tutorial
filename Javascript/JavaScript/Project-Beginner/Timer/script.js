"use strict";
const startEl = document.getElementById("btn-start");
const stopEl = document.getElementById("btn-stop");
const resetEl = document.getElementById("btn-reset");
const timeEl = document.getElementById("time");

let interval = null;
let secondElapsed = 0;

// function formatTime
const formatTime = ()=> {
    const hours = Math.floor(secondElapsed / 3600);
    const minute = Math.floor((secondElapsed % 3600) / 60);
    const second = secondElapsed % 60;

    // function format form (00h:00m:00s)
    const formatForm = `${hours.toString().padStart(2, "0")}:${minute.toString().padStart(2, "0")}:${second.toString().padStart(2, "0")}`

    // render html
    timeEl.innerHTML = formatForm;
};

// function start time
const startCount = ()=> {
    if (interval) {return;}
    interval = setInterval(()=>{
        secondElapsed ++;
        formatTime();
    }, 1000);
};

// function stop time
const stopCount = ()=> {
    clearInterval(interval);
    interval = null;
};

// function reset time
const resetCount = ()=> {
    stopCount();
    secondElapsed = 0;
    formatTime();
};

// add even
startEl.addEventListener("click", startCount);
stopEl.addEventListener("click", stopCount);
resetEl.addEventListener("click", resetCount);


