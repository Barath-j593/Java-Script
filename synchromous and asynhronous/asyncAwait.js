let newpromsise = new Promise((fulfilled, failed ) => {
    let datarecieved = true; //simulating data reception
    if (datarecieved) {
        fulfilled("Data received successfully!");
    } else {
        //failed("Failed to receive data.");
        throw new Error("Failed to receive data.");
    }
})

// newpromsise.then((message) => {console.log(message)});
// console.log("Last");
//o/p: Last
//Data received successfully!

//because the promise is asynchronous, the "Last" message is logged before the promise is resolved.

// try{
// let message = await newpromsise; // Awaiting the resolution of the promise.only for resolve
// console.log(message);
// } catch(error){
//     console.error(error);
// }
// finally{
//     console.log("Promise handling completed.");
// }
// console.log("Last");
//o/p:
//Data received successfully!
//Last

//to make it aync we need to wrap it in an async function
async function handlePromise() {
    try{
        let message = await newpromsise; // Awaiting the resolution of the promise.only for resolve
        let newMessage = await newpromsise; // Awaiting the resolution of the promise.only for resolve
        console.log(message);
        console.log(newMessage);
    } catch(error){
        console.error(error.message);
    }
    finally{
        console.log("Promise handling completed.");
    }
}
handlePromise();
console.log("Last");

/*In the above code, we created a new Promise called `newpromise`. The Promise constructor takes a function with two parameters: `fulfilled` and `failed`.
- Inside the Promise, we simulated data reception with a boolean variable `datarecieved`.
- If `datarecieved` is true, we call `fulfilled` with a success message, indicating that the Promise has been fulfilled.
- If `datarecieved` is false, we call `failed` with an error message, indicating that the Promise has been rejected.
- We then use the `await` keyword to wait for the Promise to resolve before logging the success message. This allows us to handle asynchronous code in a more synchronous manner.*/
