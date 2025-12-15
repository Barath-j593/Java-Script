function printname(){
    console.log("Barath");
}

printname();

function add(a,b){
    return a+b+c;
}  
let c=9;     
let sum=add(5,10);
console.log("Sum:",sum);
sum=add(5);// it will return NaN because b is undefined but not error
console.log("Sum:",sum);

//default parameters
function multiply(a,b=1){
    return a*b;
}
let product=multiply(5,4);
console.log("Product:",product);
product=multiply(5);
console.log("Product:",product);

//Rest parameters
function sumAll(...numbers){
    let total=0;    
    for(let num of numbers){
        total+=num;
    }
    return total;
}
let totalSum=sumAll(1,2,3,4,5);
console.log("Total Sum:",totalSum);
totalSum=sumAll(10,20);
console.log("Total Sum:",totalSum);

function printusername(uname="barath",age=25){
    console.log("Username:",uname);
    console.log("Age:",age);
}
printusername("Alice",30);
printusername();
printusername("Bob");
printusername(undefined,28);//skip first default parameter

//return type 
function isEven(num){
    return num%2===0;
}

function cubic(num){
    return (num**3,"hello");
}

let a=cubic(3);
console.log("Cubic:",a);// it will print hello because last value is returned

//Arrow function
const divide=(a,b)=>a/b;
let result=divide(20,4);
console.log("Result:",result);


