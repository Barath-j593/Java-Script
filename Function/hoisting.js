
console.log(a); // undefined due to hoisting
var a=10;
console.log(a); // 10

// console.log(b); // ReferenceError: Cannot access 'b' before initialization
let b=20;
console.log(b); // 20

//reason for ReferenceError above is that let and const are not hoisted like var. They are in a "temporal dead zone" from the start of the block until the declaration is processed. Accessing them before declaration results in a ReferenceError.

console.log(c); // ReferenceError: Cannot access 'c' before initialization
const c=30;
console.log(c); // 30

//function hoisting
console.log(add(5,10)); // 15
function add(x,y){
    return x+y;
}   
console.log(multiply(5,4)); // TypeError: multiply is not a function
var multiply=function(x,y){
    return x*y;
};
console.log(multiply(5,4)); // 20

//In the above example, the function declaration 'add' is hoisted, so it can be called before its definition. However, the function expression assigned to 'multiply' is not hoisted in the same way, leading to a TypeError when trying to call it before its definition.

console.log(multiply(5,4)); // ReferenceError: multiply is not a function
let multiply=function(x,y){
    return x*y;
};
console.log(multiply(5,4)); // 20
//Similar to 'let', the 'multiply' function expression declared with 'let' is not hoisted, resulting in a ReferenceError when attempting to call it before its definition.
//typeerror and referenceerror differences are explained above
//typerror occurs when an operation is performed on a value of an inappropriate type, while referenceerror occurs when trying to access a variable that is not defined or not accessible in the current scope.
//referenceerror happens during the variable lookup phase, while typeerror occurs during the execution phase when an operation is attempted on a value.