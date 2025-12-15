let fruits=["apple","banana","cherry"];
console.log("Using forEach:");
fruits.forEach(fruit=>console.log(fruit));

let upperFruits=fruits.map(fruit=>fruit.toUpperCase());
console.log("Using map to create new array with uppercase fruits:",upperFruits);

//chaining map and forEach
console.log("Chaining map and forEach to print lowercase fruits:");
fruits.map(fruit=>fruit.toLowerCase()).forEach(fruit=>console.log(fruit));
//difference: forEach does not return a new array, map does