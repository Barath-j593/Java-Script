let userprofile={
    name:"Barath",
    age:25,
    profession:"Developer",
    details:function(){
        console.log("Name:",this.name);
        console.log("Age:",this.age);
        console.log("Profession:",this.profession);
    }
};

userprofile.details();
console.log("Accessing properties using dot notation:");
console.log("Name:",userprofile.name);
console.log("Age:",userprofile.age);
console.log("Profession:",userprofile.profession);
console.log("Accessing properties using bracket notation:");
console.log("Name:",userprofile["name"]);
console.log("Age:",userprofile["age"]);
console.log("Profession:",userprofile["profession"]);
// Modifying properties
userprofile.age=26;
userprofile["profession"]="Senior Developer";   
console.log("Updated Age:",userprofile.age);
console.log("Updated Profession:",userprofile.profession);
// Adding new property
userprofile.location="Chennai";
console.log("Location:",userprofile.location);
// Deleting a property
delete userprofile.location;
console.log("Location after deletion:",userprofile.location); // undefined
// Iterating over properties
console.log("Iterating over properties:");
for(let key in userprofile){
    if(userprofile.hasOwnProperty(key)){
        console.log(key+":",userprofile[key]);
    }   
}
// Checking property existence
console.log("Has 'name' property:",userprofile.hasOwnProperty("name"));
console.log("Has 'location' property:",userprofile.hasOwnProperty("location"));

//shorthand property names
let pname="Alice";
let page=30;
let profession="Designer";
let dynmicKey="hobby";
let profile={pname,page,profession,[dynmicKey]:"painting",['dynmicKey']:"coding"};
console.log("Profile with explicit property names:",{pname:pname,page:page,profession:profession,[dynmicKey]:"painting"});
console.log("Profile with shorthand property names:",profile);
console.log("Hobby:",profile.hobby);
console.log("dynmicKey property:",profile.dynmicKey);
console.log("key ]",profile[dynmicKey]);
console.log("key ]",profile['dynmicKey']);
//nested object
let company={
    name:"Tech Solutions",
    address:{
        street:"123 Main St",
        city:"Metropolis",
        zip:"12345"
    },
    employees:[
        {name:"Bob",role:"Engineer"},
        {name:"Carol",role:"Manager"}
    ]
};
console.log("Company Name:",company.name);
console.log("Company Address:",company.address.city);
console.log("Employee 1 Name:",company.employees[0].name);
console.log("Employee 2 Role:",company.employees[1].role);
