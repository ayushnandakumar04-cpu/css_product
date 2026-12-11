var word="the quick brown fox jumps over the lazy dog"

const alpha="abcdefghijklmnopqrstuvwxyz"

var isPangram=true;

for(let al of alpha){

    if(! word.includes(al)){
        isPangram=false
        break
    }
}
console.log(isPangram);
