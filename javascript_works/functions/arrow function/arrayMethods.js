var arr=[2,3,4,5,6]

var squares=arr.map(num=>num**2)
console.log(squares);

var cubes=arr.map(num=>num**3)
console.log(cubes);

var addFive=arr.map(num=>num+5)
console.log(addFive);

var four=arr.map(num=>num**4)
console.log(four);

var odds=arr.filter(num=>num%2!=0)
console.log(odds);

var even=arr.filter(num=>num%2==0)
console.log(even);

var numgt4=arr.filter(num=>num>4)
console.log(numgt4);

