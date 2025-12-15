//filter method example
let numbers=[1,2,3,4,5,6,7,8,9,10];
let evenNumbers=numbers.filter(num=>num%2===0);
console.log("Even Numbers using filter():",evenNumbers);//[2,4,6,8,10]
//find method example
let firstEven=numbers.find(num=>num%2===0);
console.log("First Even Number using find():",firstEven);//2

let persons=[
    {name:"Alice",age:25},
    {name:"Bob",age:30},
    {name:"Charlie",age:35},
    {name:"David",age:40}
];
let adults=persons.filter(person=>person.age>=30);
console.log("Adults using filter():",adults);
let firstAdult=persons.find(person=>person.age>=30);
console.log("First Adult using find():",firstAdult);