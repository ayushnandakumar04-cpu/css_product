//var numbers=[2,3,2,2,3,3,4,5] 3 is a happy number bcs frequency of 3 is 3

numbers=[2,3,2,2,3,3,4,5];

happy_number={}

for(let n of numbers){
    if(n in happy_number){
        happy_number[n]+=1
    }
    else{
        happy_number[n]=1
    }
}
for (let [k,v] of Object.entries(happy_number)){
    if(k==v){
        console.log(k,"is happy number");
        
    }
}

