//CharAt
let str="Hello, World!";
let charAtIndex4=str.charAt(4);
console.log("Character at index 4:",charAtIndex4); //o/p:o
//charCodeAt
let charCodeAtIndex4=str.charCodeAt(4);
console.log("Character code at index 4:",charCodeAtIndex4); //o/p:111
//concat
let str1="Hello";
let str2="World";
let concatenatedStr=str1.concat(", ",str2,"!");
console.log("Concatenated String using concat():",concatenatedStr);
//includes
let includesWorld=str.includes("World");
console.log("Does the string include 'World'?",includesWorld);
//startsWith
let startsWithHello=str.startsWith("Hello",0);
console.log("Does the string start with 'Hello'?",startsWithHello);
//endsWith
let endsWithExclamation=str.endsWith("!");
console.log("Does the string end with '!'?",endsWithExclamation);
//indexOf
let indexOfWorld=str.indexOf("World");
console.log("Index of 'World':",indexOfWorld);
//lastIndexOf
let lastIndexOfL=str.lastIndexOf("l");
console.log("Last index of 'l':",lastIndexOfL);
//repeat
let repeatedStr=str1.repeat(3);
console.log("Repeated String using repeat():",repeatedStr);
//replace
let str4 ="hello world";
console.log(str4.replace("hello","good"))
//charAtIndex4
let str5="Hello, World!";
let charAtIndex45=str5.charAt(4);
console.log("Character at index 4:",charAtIndex45); //o/p:of
//replaceAll
let str6="The rain in Spain stays mainly in the plain.";
let newStr=str6.replaceAll("in","on");
console.log("String after replaceAll():",newStr);

//slice
let slicedStr=str.slice(7,12);
console.log("Sliced String using slice():",slicedStr);
//split
let splittedStr=str.split(", ");
console.log("Splitted String using split():",splittedStr);

//substring and substr
let substringStr=str.substring(7,12);
console.log("Substring using substring():",substringStr); //substring won't allow negative index if - given it will take as 0
console.log(str.substring(-3)) 
console.log(str.substring(8,0)) //even if u 8,0 it will take as 0,8 in substring method
let substrStr=str.substr(7,5);
console.log("Substring using substr():",substrStr);

//toLowerCase
let lowerCaseStr=str.toLowerCase();
console.log("Lowercase String using toLowerCase():",lowerCaseStr);

//toUpperCase
let upperCaseStr=str.toUpperCase();
console.log("Uppercase String using toUpperCase():",upperCaseStr);

//trim
let strWithSpaces="   Hello, World!   ";
let trimmedStr=strWithSpaces.trim();
console.log("Trimmed String using trim():",trimmedStr);

//trimStart
let trimStartStr=strWithSpaces.trimStart();
console.log("Trimmed Start String using trimStart():",trimStartStr);

//trimEnd
let trimEndStr=strWithSpaces.trimEnd();
console.log("Trimmed End String using trimEnd():",trimEndStr);

//trimleft
strWithSpaces="   Hello, World!   ";
let trimLeftStr=strWithSpaces.trimLeft();
console.log("Trimmed Left String using trimLeft():",trimLeftStr);

