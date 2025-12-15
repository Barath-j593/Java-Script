//call by reference - objects and functions are stored in heap and when we pass them to function a reference to that object is created in stack for that functions
let obj = { value: 20 };
function modifyObject(o) {
    o.value = o.value + 10;
    console.log("Inside modifyObject function:", o.value); //30
}
modifyObject(obj);
console.log("Outside modifyObject function:", obj.value); //30