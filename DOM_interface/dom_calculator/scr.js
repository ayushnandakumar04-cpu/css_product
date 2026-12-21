function Livesession(event){

    let screen=document.querySelector("#screen")
    screen.value+=event.target.value
}

function Clearall(){
    document.querySelector("#screen").value=0
}

function evaluateExpression(){

    let curExpr = document.querySelector("#screen").value
    let result=eval(curExpr)
    document.querySelector("#screen").value=result
}

function backspace(){
    let curvalue=document.querySelector("#screen").value
    console.log(curvalue);
    document.querySelector("#screen").value=curvalue.slice(0,-1)
    
}