
word="supercalifacultytype"

const vowels="aeiou"

 vCount=0;

 cCount=0

for(let char of word){

// if(vowels.includes(ch)){
//  vCount++
//}

//else{
    //c_count ++
    //}

    vowels.includes(char)?vCount++:cCount++


}
console.log("vowel count=",vCount);

console.log("c count=",cCount);

