//selecting elements using different methods
console.log(document);
//console.log({document});
console.log(document.head);
//selecting by tag name
let heading=document.getElementsByTagName("h1"); //HTMLCollection
console.log(heading);

//selecting by class name

let para=document.getElementsByClassName("para1"); //HTMLCollection
console.log(para);

//selecting by id
let p3=document.getElementById("p1"); //single element
console.log(p3);

//selecting by name
let inp=document.getElementsByName("inputbox"); //NodeList
console.log(inp);

//selecting by query selector
//using tag name
let h1=document.querySelector("h1"); //first matching element
let p4=document.querySelector(".para1"); //first matching element //for class use dot(.) before class name
console.log(p4);
//for id use hash(#) before id named
let p5=document.querySelector("#p1");
console.log(p5);

//selecting all matching elements using query selector allowed
let p6=document.querySelectorAll(".para1"); //NodeList
console.log(p6);
let inp2=document.querySelectorAll("input"); //NodeList
console.log(inp2);

let newelement=document.createElement("h3");
newelement.innerText="This is created using createElement";
document.body.appendChild(newelement);