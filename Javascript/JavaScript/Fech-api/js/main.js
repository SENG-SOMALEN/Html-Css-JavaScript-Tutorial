import { cardProductComponent } from "../component/cardProducts.js";
import { getProduct } from "../store/getData.js";

// calling product data
const productData = await getProduct("products");
console.log("productData: ", productData);

// calling users data
const usersData = await getProduct("users");
console.log("users: ", usersData);

// function render Products
function renderProducts() {
  const containerCard = document.getElementById("container-card-product");
  const productsRenderHtml = productData
    .map((product) => cardProductComponent(product))
    .join("");
  containerCard.innerHTML = productsRenderHtml;
}
renderProducts();

// even click
function evenClick(){
    productData.map((product) => {
    const button = document.getElementById(`${product.id}`);
    button.addEventListener("click", () => {
        window.location.href = `/html/details.html?id=${product.id}`
    });
    });
};
evenClick();
