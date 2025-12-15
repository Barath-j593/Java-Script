function manipulateDOM() {

    let newElement = document.createElement('li');
    //newElement.innerText = "New Item";
    //newElement.innerHTML = "<b>New Item</b>";
    newElement.textContent = "New Item Added";

    let input=document.querySelector('input').value;
    document.querySelector('input').value="";
    newElement.textContent = input;
    //document.getElementById('myList').append("text node", newElement);//append method can accept string and node objects
    //document.getElementById('myList').appendChild("textContent",newElement); //error as appendChild only accepts node objects
    let list=document.getElementById('myList');
    //list.insertBefore(newElement, list.children[0]);//inserts newElement before the first child node
    //list.insertBefore(newElement, list.childNodes[0]);
    //list.replaceChild(newElement, list.children[1]);//replaces second child element with newElement
    //list.removeChild(list.children[2]);//removes third child element 

    //list.remove();//removes the entire list from the DOM
    // Dynamic Styling or cascading style using JS
    // newElement.style.color="blue";
    // newElement.style.boxShadow="2px 2px 5px grey";
    // newElement.style.textShadow="1px 1px 2px lightgrey";
    list.prepend(newElement);//inserts newElement as the first child of the list


}