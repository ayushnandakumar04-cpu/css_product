var num=28;
var sum=0;

for(let i = 1;i<num ;i++){

    if (num%i==0){
        sum=sum+i
    }

}

if(num==sum){
    console.log("perfect number");
    
}

else{
    console.log("not perfect number");
    
}
