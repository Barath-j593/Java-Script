//named function
function add(a, b) {
    return a + b;
}
let sum = add(5, 10);
console.log("Sum:", sum);
//anonymous function
let multiply = function (a, b) {
    return a * b;
};
let product = multiply(5, 4);
console.log("Product:", product);
//function expression
let divide = function div(a, b) {
    return a / b;
};
let quotient = divide(20, 4);
console.log("Quotient:", quotient);
//IIFE (Immediately Invoked Function Expression)
let result = (function (a, b) {
    return a - b;
})(10, 5);
console.log("Result:", result);
//function as first-class citizens
function operate(a, b, operation) {
    return operation(a, b);
}
let difference = operate(10, 5, function (x, y) {
    return x - y;
});
console.log("Difference:", difference);
let power = operate(2, 3, (x, y) => x ** y);
console.log("Power:", power);

//arrow function with no parameters
let greet = () => console.log("Hello, World!");
greet();
//arrow function with single parameter
let square = x => x * x;
console.log("Square:", square(6));
//arrow function with multiple parameters
let max = (a, b) => (a > b ? a : b);
console.log("Max:", max(10, 20));

//higher-order function
function filterArray(arr, predicate) {  //predicate is called as callback function
    let result = [];
    for (let item of arr) {
        if (predicate(item)) {
            result.push(item);
        }
    }
    return result;
}
let numbers = [1, 2, 3, 4, 5, 6];
let evenNumbers = filterArray(numbers, n => n % 2 === 0);
console.log("Even Numbers:", evenNumbers);
let greaterThanThree = filterArray(numbers, n => n > 3);
console.log("Numbers Greater Than 3:", greaterThanThree);
