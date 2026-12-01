import { getData } from "../store/getData.js"
import { cardProductComponent } from "../component/cardProduct.js"

// calling function
const productData = await getData("products");
console.log("product", productData);
const userData = await getData("users");
console.log("users",userData);

// render html
const cardContent = document.getElementById("card-container");
productData.map((product)=> {
    cardContent.innerHTML += cardProductComponent(product)
});