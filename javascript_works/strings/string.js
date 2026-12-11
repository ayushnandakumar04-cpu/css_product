var cname="Ayush"

var new_str=cname.replace("Ayush","AYUSH")

var portion=cname.slice(0,3)

///console.log(new_str);

///console.log(cname.startsWith("A"));

//console.log(cname.endsWith("H"));

//console.log(cname.includes("lab"))

//console.log(portion);

//console.log(cname.length);

//console.log(cname.toUpperCase());

//console.log(cname.toLowerCase());

//console.log(cname.indexOf("u"));

//console.log(cname.lastIndexOf("v"));

//=============
//var cname="Name oifti"

//console.log(cname.split(" "));

//console.log("hello"+cname.trim("#")+"hai");

var orange_count="10"

var apple_count=10

console.log(apple_count==orange_count);

console.log(1+true);

//============

var word="icecream"

const vowels="aeiou"

var vCount=0;

for(let char of word){

    if (vowels.includes(char)){
        vCount++  
    }
}
console.log(vCount);

