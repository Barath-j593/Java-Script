let newpromsise = new Promise((resolve, reject) => {
    let datarecieved = true; //simulating data reception
    if (datarecieved) {
        resolve("Data received successfully!");
    } else {
        reject("Failed to receive data.");
    }
})

//newpromsise.then(console.log).catch(console.error);

newpromsise.then((message) => {
    console.log(message);
    return "Chained promise resolved.";
}).then((chainedMessage) => {
    console.log(chainedMessage);
}).catch((error) => {
    console.error(error);
}).finally(() => {
    console.log("Promise handling completed.");
});



/*In the above code, we created a new Promise called `newpromise`. The Promise constructor takes a function with two parameters: `resolve` and `reject`.
- Inside the Promise, we simulated data reception with a boolean variable `datarecieved`.
- If `datarecieved` is true, we call `resolve` with a success message, indicating that the Promise has been fulfilled.
- If `datarecieved` is false, we call `reject` with an error message, indicating that the Promise has been rejected.
- We then handle the Promise using the `then` method to log the success message if the Promise is resolved, and the `catch` method to log the error message if the Promise is rejected.*/

// function fetchprofile(successcallback,errorcallback ){

//     let profiledatareceived=true; //simulating profile data reception

//     if(profiledatareceived){
//         successcallback("Profile data fetched successfully!");
//     }else{
//         errorcallback("Failed to fetch profile data.");
//     }
// }

// fetchprofile(
//     (message)=>{
//         console.log(message);
//         fetchprofile(
//             (msg)=>{
//                 console.log("Nested:",msg);
//             },
//             (err)=>{
//                 console.error("Nested:",err);
//             }
//         );
//     },
//     (error)=>{
//         console.error(error);
//     }
// );

//*In the above commented code, we demonstrated callback hell by defining a function `fetchprofile` that takes two callbacks: `successcallback` and `errorcallback`.

//summary
/*Here is a **simple 4-line summary of Promises**:

1. A **Promise** is a JavaScript object that represents the result of an asynchronous operation.
2. It has **three states**: Pending → Fulfilled (resolve) → Rejected (reject).
3. Promises help avoid **callback hell** and make async code easier to read.
4. You handle results using **.then()**, **.catch()**, and **.finally()**.
This allows for cleaner and more manageable asynchronous code.*/