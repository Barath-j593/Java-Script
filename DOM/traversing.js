
//parent
function traverseDOM(){

let getparent=document.querySelector(".child1");
console.log(getparent.parentElement);//returns the parent node of the selected element

console.log(getparent.parentNode);//returns the parent node of the selected element

let getparent1=document.querySelector("html");
console.log(getparent1.parentElement);//null as html is the root element
console.log(getparent1.parentNode);//returns Document object as parent node of html element
}


//node --> Element node, Text node, attribute node


//children
function getChildren(){
let getchild=document.querySelector(".parent");
console.log(getchild.childElementCount);//returns number of child elements
console.log(getchild.children);//returns HTMLCollection of child elements
console.log(getchild.childNodes);//returns NodeList of all child nodes including text nodes
//every div have text node for space and new line

console.log(getchild.firstElementChild);//returns first child element
console.log(getchild.firstChild);//returns first child node including text node
console.log(getchild.lastElementChild);//returns last child element
console.log(getchild.lastChild);//returns last child node including text node

}

//sibling
function getSiblings(){
let getsib=document.querySelector(".child1");
console.log(getsib.previousElementSibling);//returns previous sibling element
console.log(getsib.previousSibling);//returns previous sibling node including text node
console.log(getsib.nextElementSibling);//returns next sibling element
console.log(getsib.nextSibling);//returns next sibling node including text node

}

