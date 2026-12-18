var words=["cricket","football","volleyball","chess","basketball"]

//convert all words into uppercase map
var upperwords=words.map(char=>char.toUpperCase())
console.log(upperwords);

// words starting with vowels

var Startwords=words.filter(char=>"aeiou".includes(char[0]))
console.log(Startwords);

// words whose length>5

var lenwords=words.filter(char=>char.length>5)
console.log(lenwords);

// sort words wrt length

words.sort((char1,char2)=>char1.length-char2.length)
console.log(words);

//word with most number of characters

var MostCharWord=words.reduce((char1,char2)=>char1.length>char2.length?char1:char2)
console.log(MostCharWord);
