// Using Fetch API with Promises
fetch('https://fakestoreapi.com/users').then((response) => {
   if(!response.ok){throw new Error("wrong endpoint or resource not found");
   } else {
    //console.log("Response received:", response); 
    return response.json();}}) //.json() is a promise so we are using another then
.then((data) => {console.log("Data parsed:", data[2]);})
.catch((error) => {console.error("Error occurred:", error.message);})
.finally(() => {console.log("Fetch operation completed.");});

//for invalid url
// fetch('https://fakestoreapi.com/use').then((response) => {console.log("Response received:", response); return response.json();}) //.json() is a promise so we are using another then
// .then((data) => {console.log("Data parsed:", data);})
// .catch((error) => {console.error("Error occurred:", error.message);})
// .finally(() => {console.log("Fetch operation completed.");});

//using async await
async function fetchUsers() {
    try {
        let response = await fetch('https://fakestoreapi.com/users',{method:'GET'});
        if (!response.ok) {
            throw new Error("wrong endpoint or resource not found");
        }
        let data = await response.json();
        console.log("Data parsed:", data[0]);
    } catch (error) {
        console.error("Error occurred:", error.message);
    } finally {
        console.log("Fetch operation completed.");
    }
}
fetchUsers();