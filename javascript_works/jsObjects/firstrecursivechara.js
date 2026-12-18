//var text ="ABBCD" first recursive character
//var word ="hai hello hai hello hello" word count o/p{"hai:2,"hello":3}
//var numbers=[2,3,2,2,3,3,4,5] 3 is a happy number bcs frequency of 3 is 3

var text="ABBCD"

var characters={};

for(let char of text){
    if(!(char in characters)){
        characters[char]=1    
    }
    else{
       console.log(char,"is first recursive");
       break
        
    }

}
