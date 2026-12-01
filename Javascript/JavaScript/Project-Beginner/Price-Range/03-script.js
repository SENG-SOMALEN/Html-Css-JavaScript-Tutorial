"use strict";
// const minPice = document.getElementById("min-price");
// const maxPrice = document.getElementById("max-price");
// const minRange = document.getElementById("min-range");
// const maxRange = document.getElementById("max-range");
// const progress = document.getElementById("progrees");
const progress = document.querySelector(".slider .progress");
const priceInput = document.querySelectorAll(".slider-input input");
const rangeInput = document.querySelectorAll(".slider-range input");

const priceGap = 100;

// event listener for price input fields
priceInput.forEach((input) => {
    input.addEventListener("input", (e) => {
        let minPriceValue = parseInt(priceInput[0].value);
        let maxPriceValue = parseInt(priceInput[1].value);

        if((maxPriceValue - minPriceValue >= priceGap) && maxPriceValue <= 5000){
            if(e.target.className === "min-price"){
                rangeInput[0].value = minPriceValue;
                progress.style.left = (minPriceValue / rangeInput[0].max) * 100 + "%";
            }
            else{
                rangeInput[1].value = maxPriceValue;
                progress.style.right = 100 - (maxPriceValue / rangeInput[1].max) * 100 + "%";
            }
        }
  });
});

// event listener for range input fields
rangeInput.forEach(input => {
    input.addEventListener("input", e => {
        let minRangeValue = parseInt(rangeInput[0].value);
        let maxRangeValue = parseInt(rangeInput[1].value);

        if(maxRangeValue - minRangeValue < priceGap){
            if(e.target.className === "min-range"){
                rangeInput[0].value = maxRangeValue - priceGap;
            }else{
                rangeInput[1].value = minRangeValue + priceGap;
            }
        }
        else{
            priceInput[0].value = minRangeValue;
            priceInput[1].value = maxRangeValue;
            progress.style.left = (minRangeValue / rangeInput[0].max) * 100 + "%";
            progress.style.right = 100 - (maxRangeValue / rangeInput[1].max) * 100 + "%";
        }
    })
})

