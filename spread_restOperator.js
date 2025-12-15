let hobbies=["reading","traveling","coding"];
let hobbies1=["music","sports"];

let allHobbies=[...hobbies,...hobbies1];//spread operator to combine arrays.Value changes will not reflect in original arrays
console.log("All Hobbies:",allHobbies);

let person={
    name:"Barath",
    age:25,
    profession:"Developer"
};
let personDetails={...person,location:"Chennai"};//spread operator to copy object and add new property.Value changes will not reflect in original object
console.log("Person Details:",personDetails);
let personDetails1={...person,name:"man",location:"Chennai"};//spread operator to copy object and modify existing property.Value changes will not reflect in original object
console.log("Person Details 1:",personDetails1);

//rest operator
function sum(...numbers){
    return numbers.reduce((acc,curr)=>acc+curr,0);
}
console.log("Sum of numbers:",sum(1,2,3,4,5));
function introduce(name,...details){
    console.log("Name:",name);
    console.log("Details:",details);
}
introduce("Barath","25 years old","Developer","From Chennai");
