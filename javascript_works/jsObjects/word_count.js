//var word ="hai hello hai hello hello" word count o/p{"hai:2,"hello":3}

var word="hai hello hai hello hello"
var wordCount={}
var w=word.split(" ")
for (let char of w){
    if(char in wordCount){
        wordCount[char]+=1
        
    }else{
          wordCount[char]=1

    }
  
}
console.log(wordCount);
