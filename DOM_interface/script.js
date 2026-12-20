function HandleTurnRed(){
   let headings=document.getElementsByTagName("h1")

   for(let tag of headings){
    tag.style.color="Red"
   }
}

function HandleTurnYellow(){
       let headings=document.getElementsByTagName("h3")
       Array.from(headings).map(tag=>tag.style.color="Yellow")
}

function HandleTurnGreen(){
       let headings=document.getElementsByTagName("h4")
       Array.from(headings).map(tag=>tag.style.color="Green")
}

function HandleTurnOrange(){
       let headings=document.getElementsByTagName("h2")
    Array.from(headings).map(tag=>tag.style.color="Orange")
}

function HandleTurnBlue(){
       let elements=document.getElementById("primary");
       elements.style.color="blue";
}

function HandleTurnViolet(){
   let headings=document.getElementsByClassName("Superman")

   for(let tag of headings){
    tag.style.color="Violet"
   }
}

