let bt1=document.getElementById("btn1");
let bt2=document.getElementById("btn2");

bt1.addEventListener("click",function(){
    console.log("Button 1 clicked");
});

bt1.addEventListener("click",function(){
    console.log("Button 1 clicked again");
});

function firsthandler(){
    console.log("Button 2 clicked - first handler");
}
function secondhandler(){
    console.log("Button 2 clicked - second handler");
}

bt2.onclick=function() {
    console.log("Button 2 clicked - 1st handler");
    
}
bt2.onclick=function() {
    console.log("Button 2 clicked - 2nd handler");    
}

//difference between addEventListener and onclick
//1. multiple event listeners can be added using addEventListener but only one onclick handler is allowed
//2. addEventListener allows more control over the event handling like capturing, once, passive etc.

let img=document.querySelector("img");
img.addEventListener("mouseover",function(){
    img.src="img2.png";
});
img.addEventListener("mouseout",function(){
    img.src="img3.png";
});