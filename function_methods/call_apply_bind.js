// let employee = {
//     name: "David",
//     position: "Developer",
//     displayInfo: function() {
//         console.log(`Name: ${this.name}, Position: ${this.position}`);
//     }
// };

var name="barath";

let employee1 = {
    name: "David",
    position: "Developer",
    displayInfo: () => {
        console.log(`Name: ${this.name}, Position: ${this.position}`); //arrow function does not have its own this, it takes this from surrounding context which is global object here
    }
};

employee1.displayInfo(); // Name: barath, Position: undefined

/*Good question — this is all about how this is determined in JavaScript and the difference between arrow functions and regular functions.

What happened

Arrow functions don’t have their own this. They lexically capture this from the surrounding scope (the place where they were created).

In your first run (where you saw Name: barath, Position: undefined), you were likely running in a browser at global scope. var name = "barath" becomes window.name, and the surrounding this was window, so this.name → "barath". this.position was not set → undefined.

In the second run (the file call_apply_bind.js run by Node), top-level this is not the global object. In Node modules top-level this is module.exports (which does not have name) — so this.name is undefined. Also var name declared in a module does not become a property of global in Node modules. Hence you got undefined, undefined.

Important extra point

call, apply, and bind cannot change the this of an arrow function — because arrow functions don’t use dynamic this at all.*/

let person={
    pid:"uq789",
    name:"John",
    lname:"D"
}

let person1={
    pid:"uq123",
    name:"Alice",
    lname:"W",
    
    getDetails:function(a,b){
        console.log(`Person ID: ${this.pid}, Name: ${this.name} ${this.lname} + ${a+b}`);
    }

}
person1.getDetails(10,30); //Person ID: uq123, Name: Alice W + 40
//using call to borrow getDetails method from person1 objects

person1.getDetails.call(person,10,20); //Person ID: uq789, Name: John D
//using apply to borrow getDetails method from person1 objects
person1.getDetails.apply(person,[50,70]); //Person ID: uq789, Name: John D + 120
//using bind to borrow getDetails method from person1 objects
let boundFunction = person1.getDetails.bind(person,100,200);
boundFunction(); //Person ID: uq789, Name: John D + 300
//In bind we need to call the returned function to see the result
//In call and apply the function is invoked immediately
