let person = {
    name: "John",
    age: 30,
    city: "New York"
};
console.log("Original Object:", person);

//prototype means all the methods and properties available for that object

//prototypic inheritance
// In JavaScript, objects can inherit properties and methods from other objects. This is known as prototypic inheritance.


//object.create
let newPerson = Object.create(person);
console.log("New Person Object using Object.create():", newPerson); //it will be empty object but prototype will be person object
console.log(newPerson.__proto__); //it will show person object as prototype
newPerson.name = "Alice";
console.log("New Person Object using Object.create():", newPerson);
console.log(newPerson.__proto__);//it will not reflect name change as prototype is still person object
console.log("New Person's Age (inherited):", newPerson.age);
console.log(Object.getPrototypeOf(newPerson)); //getting prototype of newPerson

//object.assign
let target = { a: 1, b: 2 };
let source = { b: 4, c: 5 };
let returnedTarget = Object.assign(target, source);
console.log("Target Object after Object.assign():", returnedTarget); // { a: 1, b: 4, c: 5 } it is used to copy properties from source to target(merges two objects)
console.log("Source Object:", source); // { b: 4, c: 5 }
console.log("Target Object:", target); // { a: 1, b: 4, c: 5 }

//object.entries
let obj = { name: "Bob", age: 25, city: "Chicago" };
let entries = Object.entries(obj);
console.log("Object Entries using Object.entries():", entries); // [ ['name', 'Bob'], ['age', 25], ['city', 'Chicago'] ]

//object.fromEntries
let entriesArray = [['name', 'Charlie'], ['age', 28], ['city', 'San Francisco']];
entriesArray.push(['country', 'USA']); //adding one more entry to demonstrate
let objFromEntries = Object.fromEntries(entriesArray);
console.log("Object from Entries using Object.fromEntries():", objFromEntries); // { name: 'Charlie', age: 28, city: 'San Francisco' }

//object.keys
let keys = Object.keys(obj);
console.log("Object Keys using Object.keys():", keys); // [ 'name', 'age', 'city' ]

//object.values
let values = Object.values(obj);
console.log("Object Values using Object.values():", values); // [ 'Bob', 25, 'Chicago' ]

//object.freeze
let freezeObj = { prop1: "value1", prop2: "value2" };
Object.freeze(freezeObj);
freezeObj.prop1 = "newValue"; // This will not change the property
console.log("Frozen Object after modification attempt:", freezeObj); // { prop1: 'value1', prop2: 'value2' }

//object.isfrozen
let isFrozen = Object.isFrozen(freezeObj);
console.log("Is the object frozen?", isFrozen); // true

//object.seal
let sealObj = { propA: "A", propB: "B" };
Object.seal(sealObj);  // Prevents adding or removing properties
sealObj.propA = "newA"; // This will change the property
delete sealObj.propB;   // This will not delete the property
console.log("Sealed Object after modification attempt:", sealObj); // { propA: 'newA', propB: 'B' }

//object.isSealed
let isSealed = Object.isSealed(sealObj);
console.log("Is the object sealed?", isSealed); // true

//object.hasOwnProperty
let hasProp = obj.hasOwnProperty("name");
console.log("Does the object have 'name' property?", hasProp);

