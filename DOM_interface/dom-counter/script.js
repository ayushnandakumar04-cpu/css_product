function handleIncrement(){
    let screen=document.querySelector("#screen");
    let numvalue=Number(screen.innerHTML);
    let newvalue=numvalue+1;
    screen.innerHTML=`${newvalue}`
}

function handleReset(){
    let screen=document.querySelector("#screen").innerHTML=0;
}

function handleDecrement(){
    let screen=document.querySelector("#screen");
    let numvalue=Number(screen.innerHTML);
    let newvalue=numvalue-1;
    screen.innerHTML=`${newvalue}`
}