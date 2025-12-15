let arr=[10,20,30,40,50]

let [first,second,...rest]=arr;//destructuring with rest operator
console.log("First Element:",first);
console.log("Second Element:",second);
console.log("Rest of the Elements:",rest);
let[a,,b,...others]=arr;//skipping elements during destructuring
console.log("a:",a);
console.log("b:",b);
console.log("Others:",others);

//nested array destructuring
let nestedArr=[1,2,[3,4],[5,6]];
let [x,y,[z1,z2],[w1,w2]]=nestedArr; 

console.log("x:",x);
console.log("y:",y);
console.log("z1:",z1);
console.log("z2:",z2);
console.log("w1:",w1);
console.log("w2:",w2);

//default values in destructuring
let arr2=[100];
let [m=10,n=20,n1]=arr2;
console.log("m:",m);
console.log("n:",n);

//swapping variables using destructuring
let p=5;
let q=10;
console.log("Before Swapping: p =",p,", q =",q);
[p,q]=[q,p];
console.log("After Swapping: p =",p,", q =",q);

//object destructuring
let person={
    name:"Barath",
    age:25,
    profession:"Developer"
};
let {name,age,profession}=person;
console.log("Name:",name);
console.log("Age:",age);
console.log("Profession:",profession);
//nested object destructuring
let employee={
    id:101,
    personalInfo:{
        name:"Barath",
        age:25
    },
    jobInfo:{
        profession:"Developer",
        experience:3
    }
};
let {id,personalInfo:{name:empName},jobInfo:{profession:empProfession,experience:empExperience}}=employee;
console.log("Employee ID:",id);
console.log("Employee Name:",empName);
// console.log("Employee Age:",empAge);
console.log("Employee Profession:",empProfession);
console.log("Employee Experience:",empExperience);