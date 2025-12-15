//uncurrying function
function add(a,b,c)
{
    console.log("Sum:",a+b+c);
}
add(1,2,3);//normal call

//currying
function curryAdd(a){
    return function(b){
        return function(c){
            console.log("Curried Sum:",a+b+c);
        }
    }
}
curryAdd(1)(2)(3);//curried call

let curry1=curryAdd(5);
console.log(typeof curry1);// it will return function
let curry2=curry1(10);
curry2(15);//curried call in steps