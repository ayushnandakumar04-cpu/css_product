var num =153
let copy=num;
let total=0;
let dig=num.toString().length;

while (num!=0){
    digit=num%10;
    tot=digit**dig;
    total=total+tot;
    num=Math.floor(num/10);

}
console.log(total);

if (total==copy){
    console.log("amstrong");
    
}
else{
    console.log("not amstrong");
    
}

