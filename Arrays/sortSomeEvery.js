let arr=[10,200,3,400,50]

//sorting in ascending order
let ascSorted=arr.sort((a,b)=>a-b);
console.log("Ascending Sort:",ascSorted);//[3,10,50,200,400]
//arr.sort((a, b) => a.localeCompare(b)); for strings

//a-b =>positive value => swap
//a-b =>negative value => no swap
//sorting in descending order
let descSorted=arr.sort((a,b)=>b-a);
console.log("Descending Sort:",descSorted);//[400,200,50,10,3]

//b-a =>positive value => swap
//b-a =>negative value => no swap
//some method to check if any element is greater than 100
let anyGreaterThan100=arr.some(num=>num>100);
console.log("Any element greater than 100:",anyGreaterThan100);
//every method to check if all elements are less than 500
let allLessThan500=arr.every(num=>num<500);
console.log("All elements less than 500:",allLessThan500);