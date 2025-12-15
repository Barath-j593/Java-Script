// import { logindata as newperson } from "./loginpage.mjs";
// import  data  from "./signup.mjs"; //as it is a default export we can give any name
import {logindata,loginfo} from "./loginpage.mjs";
import {signupdata} from "./signup.mjs";

function application() {
    // console.log(newperson);
    // console.log(data);
    loginfo();
    signupdata();
}

application();