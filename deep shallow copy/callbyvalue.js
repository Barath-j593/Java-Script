//stack - to store primitive values
//heap - to store objects and functions

//call by value - primitive data types are stored in stack and when we pass them to function a copy of that value is created in stack for that functions
let x = 10;
function modifyValue(a) {
    a = a + 5;
    console.log("Inside modifyValue function:", a); //15
}
modifyValue(x);
console.log("Outside modifyValue function:", x); //10

//call by reference - objects and functions are stored in heap and when we pass them to function a reference to that object is created in stack for that functions
let obj = { value: 20 };
function modifyObject(o) {
    o.value = o.value + 10;
    console.log("Inside modifyObject function:", o.value); //30
}
modifyObject(obj);
console.log("Outside modifyObject function:", obj.value); //30