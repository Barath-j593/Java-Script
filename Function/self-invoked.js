function normalFunction() {
    console.log("This is a normal function.");
}   
normalFunction();
// Self-invoked function or Immediately Invoked Function Expression (IIFE)
(function selfInvokedFunction() {
    console.log("This is a self-invoked function.");
})();

// IIFE with parameters
(function greet(name) {
    console.log("Hello, " + name + "!");
})("Barath");

// IIFE that returns a value
let result = (function add(a, b) {
    return a + b;
})(5, 10);
console.log("Sum from IIFE:", result);

// IIFE with arrow function
let product = ((a, b) => a * b)(4, 5);
console.log("Product from IIFE:", product);

// IIFE to create a private scope or closure
let counter = (function () {
    let count = 0; // private variable
    return function () {
        count++;
        return count;
    };
})();
console.log("Counter:", counter()); // 1
console.log("Counter:", counter());
console.log("Counter:", counter()); // 3
//explaination about IIFE
// IIFE is a function that runs as soon as it is defined. It helps in creating a private scope, avoiding global namespace pollution, and can be used for initialization tasks.

//closure
function outerFunction() {
    let outerVar = "I am from outer function";
    return function innerFunction() {
        console.log(outerVar);
    };
}       
let closureFunction = outerFunction();
closureFunction(); // It will print "I am from outer function"
//explaination about closure
// A closure is a function that retains access to its lexical scope even when the function is executed outside that scope. It allows the inner function to access variables from the outer function even after the outer function has finished executing.
