const baseUrl = "https://fakestoreapi.com/";
export async function getData(endpoint) {
    const response = await fetch(baseUrl + endpoint);
    // conver into javascript Object
    const data = await response.json();
    // console.log(data);
    return data;
};