 //deep copy
let a=10;
let b=a; //copying value of a to b

let obj1={name:"barath",age:25};
let obj2={ ...obj1};//using spread operator to create deep copy of obj1 to obj2
obj2.name="kumar";
console.log("obj1:",obj1); //obj1: { name: 'barath', age: 25 }
console.log("obj2:",obj2); //obj2: { name: 'kumar', age: 25 }

//shallow copying
let arr1=[1,2,3,4,5];
let arr2=arr1; //shallow copy, both arr1 and arr2 point to same array in heap
arr2.push(6);
console.log("arr1:",arr1); //arr1: [ 1, 2, 3, 4, 5, 6 ]
console.log("arr2:",arr2); //arr2: [ 1, 2, 3, 4, 5, 6 ]

let person1={name:"John",address:{city:"New York",zip:10001}};
let person2={...person1};//shallow copy using spread operator
person2.name="Alice";
person2.address.city="Los Angeles";
console.log("person1:",person1); //person1: { name: 'John', address: { city: 'Los Angeles', zip: 10001 } }
console.log("person2:",person2); //person2: { name: 'Alice', address: { city: 'Los Angeles', zip: 10001 } }
//To create deep copy of nested objects
let person22={...person1,address:{...person1.address}};//deep copy of nested object using spread operator
person22.address.city="San Francisco";
console.log("person1 after person22 modification:",person1); //person1 after person22 modification: { name: 'John', address: { city: 'Los Angeles', zip: 10001 } }            
console.log("person22 after modification:",person22); //person22 after modification: { name: 'John', address: { city: 'San Francisco', zip: 10001 } }   

//To create deep copy of nested objects we can use JSON methods
let person3=JSON.parse(JSON.stringify(person1));
person3.address.city="Chicago";
console.log("person1 after deep copy modification:",person1); //person1 after deep copy modification: { name: 'John', address: { city: 'Los Angeles', zip: 10001 } }            
console.log("person3 after deep copy modification:",person3); //person3 after deep copy modification: { name: 'John', address: { city: 'Chicago', zip: 10001 } }            

/*In the above code, we demonstrated deep copy and shallow copy in JavaScript.

1. Deep Copy:
   - We created a primitive variable `a` and copied its value to `b`. Changing `b` does not affect `a`.
   - We created an object `obj1` and made a deep copy to `obj2` using the spread operator. Modifying `obj2` does not affect `obj1`.
2. Shallow Copy:
   - We created an array `arr1` and assigned it to `arr2`. Both variables point to the same array in memory, so modifying `arr2` also affects `arr1`.
   - We created a nested object `person1` and made a shallow copy to `person2` using the spread operator. Modifying a nested property in `person2` also affects `person1`.
   - To create a deep copy of the nested object, we used `JSON.parse(JSON.stringify())` to create `person3`. Modifying `person3` does not affect `person1``.*/

arr1 = [1, 2, [3, 4, 5]];
arr2 = [...arr1]; //shallow copy using spread operator
arr1[2].push(6);
console.log("arr1 after nested modification:", arr1); //arr1 after nested modification: [ 1, 2, [ 3, 4, 5, 6 ] ]
console.log("arr2 after arr1 nested modification:", arr2); //arr2 after arr1 nested modification: [ 1, 2, [ 3, 4, 5, 6 ] ]
//To create deep copy of nested array
arr2 = [ ...arr1.slice(0,2), [...arr1[2]] ]; //deep copy of nested array using spread operator
//or arr2 = JSON.parse(JSON.stringify(arr1));
arr2 = JSON.parse(JSON.stringify(arr1));
arr1[2].push(7);
console.log("arr1 after deep copy nested modification:", arr1); //arr1 after deep copy nested modification: [ 1, 2, [ 3, 4, 5, 6, 7 ] ]
console.log("arr2 after arr1 deep copy nested modification:", arr2); //arr2 after arr1 deep copy nested modification: [ 1, 2, [ 3, 4, 5, 6 ] ]
/*In the above code, we further demonstrated shallow and deep copying with nested arrays.
- We created a nested array `arr1` and made a shallow copy to `arr2` using the spread operator. Modifying the nested array in `arr1` also affected `arr2`.
- To create a deep copy of the nested array, we used `JSON.parse(JSON.stringify())` to create a new `arr2`. Modifying the nested array in `arr1` did not affect `arr2`.*/