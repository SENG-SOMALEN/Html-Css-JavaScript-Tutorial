import { cardDetailsComponent } from "../component/detailCard.js";
import { getProduct } from "../store/getData.js";

// get data from
const data = await getProduct("products");

// quey id from url
const param = new URLSearchParams(window.location.search);
const id = param.get("id");

const products = data.find(product => String(product.id) === String(id));

if (products) {
    const detailsContainer = document.getElementById("details-container");
    detailsContainer.innerHTML = cardDetailsComponent(products);
}