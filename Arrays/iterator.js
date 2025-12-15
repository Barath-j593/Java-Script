let arr=[10,20,30];
for(let value of arr){
    console.log("Array value:",value);
}

let str="Hello";
for(let char of str){
    console.log("String character:",char);
}

function* genNumbers(){
    yield 1;
    yield 2;
    yield 3;
}
let numberGen=genNumbers();
for(let num of numberGen){
    console.log("Generated number:",num);
}

let obj={a:1,b:2,c:3};
for(let key of Object.keys(obj)){
    console.log("Object key:",key,"Value:",obj[key]);
}
// Custom iterable object
let customIterable={
    items:["apple","banana","cherry"],
    [Symbol.iterator]:function* (){
        for(let item of this.items){
            yield item;
        }
    }
};

let person1={
    name:"Barath",
    age:25,
    profession:"Developer",
    details:function(){
        console.log("Name:",this.name);
        console.log("Age:",this.age);
        console.log("Profession:",this.profession);
    }
};

for(key in person1){
    console.log(key,person1[key]);
}

console.log(person1.details);

