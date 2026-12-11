var text=["i","c","e","c","r","e","a","m"]

var left=0

var right=text.length-1

const vowels="aeiou"

while(left<right){

    if(vowels.includes(text[left]&&vowels.includes(text[right]))){

        [text[right],text[left]]=[text[left],text[right]]

        left++;
        right--;
    }
    if (!vowels.includes(text[left]))
        left++
    else{
        right--
    }
}
console.log(text);
