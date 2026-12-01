const priceInput = document.querySelectorAll(".price-input input");
const rangeInput = document.querySelectorAll(".range-input input");
const progress = document.querySelector(".slider .progress");

let priceGap = 300;

priceInput.forEach(input => {
    input.addEventListener("input", e => {
        let minPrice = parseInt(priceInput[0].value);
        let maxPrice = parseInt(priceInput[1].value);

        if((maxPrice - minPrice >= priceGap) && maxPrice <= 5000){
            if(e.target.className === "input-min"){
                rangeInput[0].value = minPrice;
                progress.style.left = (minPrice / rangeInput[0].max) * 100 + "%";
            }
            else{
                rangeInput[1].value = maxPrice;
                progress.style.right = 100 - (maxPrice / rangeInput[1].max) * 100 + "%";
            }
        }
    });
});

rangeInput.forEach(input => {
    input.addEventListener("input", e => {
        let minRange = parseInt(rangeInput[0].value);
        let maxRange = parseInt(rangeInput[1].value);

        if(maxRange - minRange < priceGap){
            if(e.target.className === "range-min"){
                rangeInput[0].value = maxRange -priceGap;
            }
            else{
                rangeInput[1].value = minRange + priceGap;
            }
        }
        else{
            priceInput[0].value = minRange;
            priceInput[1].value = maxRange;
            progress.style.left = (minRange / rangeInput[0].max) * 100 + "%";
            progress.style.right = 100 - (maxRange / rangeInput[1].max) * 100 + "%";
        }
    });
});