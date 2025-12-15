let inputvalue=document.getElementsByClassName("calculator-screen")[0];
function addvalue(elment){
    if(inputvalue.value=="Error"){
        inputvalue.value="";
    }
    if(inputvalue.value=="Infinity"){
        inputvalue.value="";
    }
    
    if(elment=="C"){
        inputvalue.value="";
        return;
    }
    if(elment=="DEL"){
        inputvalue.value=inputvalue.value.slice(0,-1);
        return;
    }
    if(elment=="="){
        try{
            inputvalue.value=eval(inputvalue.value);
        }catch{
            inputvalue.value="Error";
        }

        return;
    }
    inputvalue.value+=elment;
}



