let flavors=["vanilla","chocolate","strawberry"];
console.log("Flavors:",flavors);
console.log("First flavor:",flavors[0]);

//adding elements   

flavors.push("mint");//adds at the end
console.log("After push:",flavors);
flavors.unshift("cookie dough","beer");//adds at the beginning
console.log("After unshift:",flavors);

//removing elements
let removedFlavor=flavors.pop();//removes from the end
console.log("Removed flavor:",removedFlavor);
console.log("After pop:",flavors);
removedFlavor=flavors.shift();//removes from the beginning
console.log("Removed flavor:",removedFlavor);
console.log("After shift:",flavors);
//finding elements
let index=flavors.indexOf("chocolate");
console.log("Index of chocolate:",index);
index=flavors.indexOf("banana");
console.log("Index of banana:",index);
//splicing
flavors.splice(1,0,"butterscotch");//adds butterscotch at index 1
console.log("After splice (add):",flavors);
flavors.splice(2,1);//removes 1 element at index 2
//iterating over array
console.log("Iterating using for loop:");
for(let i=0;i<flavors.length;i++){
    console.log(flavors[i]);
}
console.log("Iterating using for...of loop:");
for(let flavor of flavors){
    console.log(flavor);
}
console.log("Iterating using forEach:");
flavors.forEach(flavor=>console.log(flavor));

//heterogeneous array
let mixedArray=[42,"hello",true,{name:"Alice"},[1,2,3]];
console.log("Mixed Array:",mixedArray);

//dense array
let denseArray=[1,2,3,4,5];
console.log("Dense Array:",denseArray);
//sparse array
let sparseArray=[];
sparseArray[0]=10;
sparseArray[5]=50;
console.log("Sparse Array:",sparseArray);
console.log("Length of Sparse Array:",sparseArray.length);//length is 6

//array methods
let numbers=[5,2,9,1,5,6];
console.log("Numbers:",numbers);
numbers.sort((a,b)=>a-b);
console.log("Sorted Numbers:",numbers);
let filtered=numbers.filter(num=>num>4);
console.log("Filtered Numbers (>4):",filtered);
let mapped=numbers.map(num=>num*2);
console.log("Mapped Numbers (x2):",mapped);
let sum=numbers.reduce((acc,num)=>acc+num,0);
console.log("Sum of Numbers:",sum);

//flattening nested arrays
let nestedArray=[1,[2,3],[4,[5,6]]];
let flatArray=nestedArray.flat(2);
console.log("Flattened Array:",flatArray);
let flatArray1=nestedArray.flat(Infinity);
console.log("Fully Flattened Array:",flatArray1);

//finding elements with find and findIndex
let found=numbers.find(num=>num>4);
console.log("First number >4:",found);
let foundIndex=numbers.findIndex(num=>num>4);
console.log("Index of first number >4:",foundIndex);

//fill method
let fillArray=new Array(5).fill(0);
console.log("Filled Array:",fillArray);
fillArray.fill(7,1,4);
console.log("Partially Filled Array:",fillArray);
//
