var age=10 //declaring a variable
var age //redeclaring a variable
console.log(age) //printing the variable value o/p:10
age=20 //reassigning the variable
console.log(age) //printing the variable value o/p:20

let score=50 //declaring a variable
//let score=70 //redeclaring a variable o/p:error
console.log(score) //printing the variable value o/p:50
score=70 //reassigning the variable
console.log(score) //printing the variable value o/p:70

const pi=3.14 //declaring a variable
//const pi=3.15 //redeclaring a variable o/p:error
console.log(pi) //printing the variable value o/p:3.14
//pi=3.15 //reassigning the variable o/p:error
console.log(pi) //printing the variable value o/p:3.14

//printing statement
console.log("Hello World")
//alert(age) //pop up alert box
document.write("Welcome to JavaScript") //writing to the html document
//confirm(age) //pop up confirm box
//prompt("Enter your age") //pop up prompt box

//let username=prompt("Enter your name") //taking input from user
//console.log("Welcome "+username) //printing the input value
console.error("This is an error message") //printing error message
console.warn("This is a warning message") //printing warning message

console.clear() //clearing the console

//data types in javascript
//let name="Barath" //string data type
let marks=95.5 //number data type
let isPassed=true //boolean data type
let address=null //null data type

//non-primitive data types
let fruits=["apple","banana","orange"] //array data type
let person //object data type
console.log(fruits instanceof Array); // true
console.log(typeof fruits) //printing the data type o/p:object
console.log(typeof marks) //printing the data type o/p:number
console.log(fruits) //printing the array o/p:["apple","banana","orange"]
console.log(fruits[1]) //printing the array element at index 1 o/p:banana
console.log(fruits.length) //printing the length of the array o/p:3

//object data type
person={
    name:"Barath",
    age:20
}

console.log(person) //printing the object o/p:{name:"Barath", age:20}
console.log(person.name) //printing the object property o/p:Barath
console.log(person.age) //printing the object property o/p:20

