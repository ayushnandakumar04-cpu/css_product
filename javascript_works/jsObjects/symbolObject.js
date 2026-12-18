var user_input="{}[]()"
var symbolObject={
    "{":"}",
    "[":"]",
    "(":")"
}

var stack=[]

for (let sym of user_input){
    if(sym in symbolObject){
        stack.push(sym)
    }
    else{
        let t=stack.pop()
        if (!(sym==symbolObject[t])){
            isValid=false
             break
        }         
    }    
}
if (isValid=false){
    console.log("valid");
}
else{
    console.log(stack.length==0?"valid":"invalid");
    
}

