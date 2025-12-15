let str="45"
let num=10

// string + any other data type results in string concatenation
let result1=str+num
console.log("String + Number:",result1) //o/p:4510
console.log("Type of result1:",typeof result1) //o/p:string

//number + boolean results in number addition
let bool=true //boolean true is treated as 1
let result2=num+bool
console.log("Number + Boolean:",result2) //o/p:11
console.log("Type of result2:",typeof result2) //o/p:number
//null + number results in number addition
let n=null //null is treated as 0
let result3=n+num
console.log("Null + Number:",result3) //o/p:10
console.log("Type of result3:",typeof result3) //o/p:number
//undefined + number results in NaN
let u=undefined
let result4=u+num
console.log("Undefined + Number:",result4) //o/p:NaN
console.log("Type of result4:",typeof result4) //o/p:number
//number + object or array results in string concatenation
let obj={key:"value"}
let result5=num+obj
console.log("Number + Object:",result5) //o/p:10[object Object]
console.log("Type of result5:",typeof result5) //o/p:string
//type conversion
let strToNum=Number(str) //converting string to number
console.log("String to Number:",strToNum) //o/p:45
console.log("Type of strToNum:",typeof strToNum) //o/p:number
let numToStr=String(num) //converting number to string
console.log("Number to String:",numToStr) //o/p:"10"
console.log("Type of numToStr:",typeof numToStr) //o/p:string
//number of array
let arr=[1,2,3]
let arrToStr=String(arr) //converting array to string
console.log("Array to String:",arrToStr) //o/p:"1,2,3"
console.log("Type of arrToStr:",typeof arrToStr) //o/p:string
let strToArr=arr.toString() //converting array to string using toString()
let numFromStr=Number("123abc") //invalid number conversion results in NaN
num=parseInt("123abc") //parsing number from string
console.log("Parsed Number from String:",num) //o/p:123
console.log("Type of num:",typeof num) //o/p:number
