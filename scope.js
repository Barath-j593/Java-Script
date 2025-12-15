// //scope

// function scopeTest() {
//     var a = 1; // function-scoped
//     let b = 2; // block-scoped
//     const c = 3; // block-scoped
//     if (true) {
//         var a = 10; // same variable
//         let b = 20; // different variable
//         const c = 30; // different variable
//         console.log("Inside block: a =", a);
//         console.log("Inside block: b =", b);
//         console.log("Inside block: c =", c);
//     }
//     console.log("Outside block: a =", a);
//     console.log("Outside block: b =", b);
//     console.log("Outside block: c =", c);
// }
// scopeTest();

// //global scope
 var globalVar = "I am global";
// function checkGlobal() {
//     console.log(globalVar); // accessible
// }
// checkGlobal();
// console.log(globalVar); // accessible

let globalLet = "I am also global";
// function checkGlobalLet() {
//     console.log(globalLet); // accessible
// }
// checkGlobalLet();
// console.log(globalLet); // accessible 

console.log(window.globalVar); // accessible in browser
console.log(window.globalLet); // undefined in browser  same for const