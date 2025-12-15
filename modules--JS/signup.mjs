//default export

let sdata={
    uname:"user",
    urole:"subscriber",
    uemail:"user@example.com"
}
//export default signupdata;

export function signupdata(){
    console.log(sdata);
}

//only one default export is allowed per module