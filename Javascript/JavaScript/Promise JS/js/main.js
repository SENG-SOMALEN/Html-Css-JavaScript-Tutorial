"use strict";
// get fakeStroreAip
const baseUrl = "https://api.escuelajs.co/api/v1";

// function getAllProducts
// async function getAllProducts() {
//     try {
//         const response = await fetch(`${baseUrl}/products?offset=50&limit=10`);

//         if(!response.ok) {
//             throw new Error(`HTTP error status: , ${response.status}`)
//         }
//         // convern json data into object js
//         const data = await response.json()
//         console.log("dataProducts: ", data);
//         return data;
//     }
//     catch (error) {
//         console.error(error);
//         return [];
//     }
// };
// // render html
// function renderCardProduct(products) {
//     const card = products.map((product) => {
//         return `
//         <div>
//             <h1>${product?.title}</h1>
//             <h5>${product?.price}</h5>
//             <p>${product.description}</p>
//             <img src="${product?.images[0]}" alt="">
//         </div>
//     `
//     }).join("");
//     const containeCard = document.getElementById("cardProduct");
//     containeCard.innerHTML += card;
// }

// // calling function getallproduct
// getAllProducts().then(product=>{
//     renderCardProduct(product);
// });


// // getdata
// async function getAllProduct() {
//     try {
//         const response = await fetch(`${baseUrl}/products?offset=0&limit=10`);
//         // condition response
//         if (!response.ok) {
//             throw new Error(`HTTP error status: ${response.status}`);
//         };
//         // conver json into object js
//         const data = await response.json();
//         console.log(data)
//         return data;
//     }
//     catch (error) {
//         console.error(error);
//     }
// };

// // render function
// function renderProduct(products) {
//     const card = products.map((product) => {
//         return `
//         <div>
//             <h1>${product?.title || "noName"}</h1>
//             <h5>${product?.price || "$000"}</h5>
//             <p>${product?.description}</p>
//             <img src="${product?.images[0] || "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTar_ouGael5ODlrC1kbFbKLpEPSJtTQqdaIg&s"}" alt="">
//         </div>
//         `
//     }).join();
//     // dom
//     const container = document.getElementById("cardProduct");
//     container.innerHTML += card;
// };
// // calling funGetAllproduct
// getAllProduct().then(product=>{
//     // calling renderFun
//     renderProduct(product);
// });

// get all products
async function getAllProduct() {
    try {
        // response api
        const response = await fetch(`${baseUrl}/products`);
        // conver json into object js
        const data = await response.json();
        console.log(data)
        return data;
    }
    catch (error) {
        console.Error(error)
    }
};

// render html
function renderProduct(products) {
    const card = products.map((prodcut) => {
        return      `
            <div class="bg-neutral-primary-soft block max-w-sm p-6 border border-default rounded-base shadow-xs flex-shrink-0">
                <a href="#">
                    <img class="rounded-base" src="${prodcut?.images}" alt="" />
                </a>
                <a href="#">
                    <h5 class="mt-6 mb-2 text-2xl font-semibold tracking-tight text-heading">${prodcut?.title}</h5>
                </a>
                <p class="mb-6 text-body">${prodcut?.description}</p>
                <a href="#" class="inline-flex items-center text-body bg-neutral-secondary-medium box-border border border-default-medium hover:bg-neutral-tertiary-medium hover:text-heading focus:ring-4 focus:ring-neutral-tertiary shadow-xs font-medium leading-5 rounded-base text-sm px-4 py-2.5 focus:outline-none">
                    Read more
                    <svg class="w-4 h-4 ms-1.5 rtl:rotate-180 -me-0.5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24"><path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 12H5m14 0-4 4m4-4-4-4"/></svg>
                </a>
            </div>
                    `
    }).join();
    // dom
    const containerCard = document.getElementById("container");
    containerCard.innerHTML += card;
};

// calling funGet
getAllProduct().then((product) => {
    renderProduct(product);
});




// function getProductsById
// async function getProductById() {
//     try {
//         const response = await fetch(`${baseUrl}/Products/344`);
//         const data = await response.json()
//         console.log("dataId: ", data)
//     }
//     catch (error) {
//         console.error(error)
//     }
// };
// // calling function
// getProductById();




// crate newProduct
// async function createProduct() {
//     const newProduct = {
//         title: "old Product",
//         price: 10,
//         description: "A description",
//         categoryId: 70,
//         images: ["https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTLu4ZE4JJ7hDdoG9KaH6iFcLHHUJBYEBR2KQ&s"]
//     };
//     const response = await fetch(`${baseUrl}/Products`, {
//         method: "POST",
//         headers: {
//             "content-type": "application/json"
//         },
//         body: JSON.stringify(newProduct)
//     });
//     const data = await response.json()
//     if (data) {
//         console.log("create product successfully!");
//     }
//     else {
//         console.log("create product unsuccessfully")
//     }
// };
// // calling fun
// createProduct();

async function createProduct() {
    try {
        const newproduct = {
            title: "mee252523",
            price: 199.99,
            description: "new productc",
            categoryId: 64,
            images: [
                "https://unchainedcrypto.com/wp-content/uploads/2024/08/Untitled-design.png"
            ]
        };
        const response = await fetch(`${baseUrl}/products`, {
            method: "POST",
            headers: {
                "content-type": "application/json"
            },
            body: JSON.stringify(newproduct)
        });
        const data = await response.json();
    }
    catch (error) {
        console.Error(error);
    }
};
createProduct();





// update a product
// async function updateProduct() {
//     const update = {
//         title: "Change title",
//         price: 10000,
//         images: [
//             "https://m.media-amazon.com/images/I/517i1zjTFNL._AC_UF1000,1000_QL80_.jpg"
//         ]
//     };
//     const response = await fetch(`${baseUrl}/products/450`, {
//         method: "PUT",
//         headers: {
//             "content-type": "application/json"
//         },
//         body: JSON.stringify(update)
//     });
//     const data = await response.json()
// }
// updateProduct();


async function updateProduct() {
    try {
        const updateproduct = {
            images: [
                "https://preview.redd.it/post-the-best-cat-memes-you-got-in-the-comments-please-v0-kg82lbnu0ste1.png?auto=webp&s=e6f9eee86484f5de3f4e31f3c33b2d07fb982bd5"
            ]
        };
        const res = await fetch(`${baseUrl}/products/10`, {
            method: "PUT",
            headers: {
                "content-type": "application/json"
            },
            body: JSON.stringify(updateproduct)
        })
    }
    catch (error) {
        console.log(error)
    }
};
updateProduct();




// delete product
// async function deleteProduct() {
//     const response = fetch(`${baseUrl}/Products/450`, {
//         method: "DELETE"
//     })
// };
// deleteProduct();