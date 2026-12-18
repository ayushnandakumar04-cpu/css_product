var word=["earn","learn","air","power","fight"]
vowel="aeiou"

var words=word.map(char=>char.toUpperCase())
console.log(words);

var vowelwords=word.filter(char=>"aeiou".includes(char[0]))
console.log(vowelwords);

var arr=[2,3,4,5,6,1,10,20,100,200]

var product=arr.reduce((n1,n2)=>n1*n2)
console.log(product);

var sum=arr.reduce((n1,n2)=>n1+n2)
console.log(sum);

var max=arr.reduce((n1,n2)=>n1>n2?n1:n2)
console.log(max);

var min=arr.reduce((n1,n2)=>n1<n2?n1:n2)
console.log(min);

arr.sort()
console.log(arr);

var arr=[2,3,4,5,6,1,10,20,100,200]

arr.sort((num1,num2)=>num2-num1)
console.log(arr);
