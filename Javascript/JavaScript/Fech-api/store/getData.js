// baseUrl
const baseUrl = "https://fakestoreapi.com/";

// funtion getProduct 
export async function getProduct(endpoint) {
    try {
        const response = await fetch(baseUrl + endpoint);
        // condition response 
        if (!response.ok) {
            console.log("Error", response.status);
        }
        // conver json into object
        const data = await response.json();
        console.log(data)
        return data;
    }
    catch (error) {
        console.error(error)
    }
};

