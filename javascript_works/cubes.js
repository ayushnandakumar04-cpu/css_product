var n=322
var sum=0

while (n!=0){
    digit=n%10;
    cubes=digit**3;
    sum=sum+cubes;
    num=Math.floor(n/10);
}
console.log(sum);


/// squres of number

var n=45
var s=0

while (n!=0){
    digit=n%10;
    squares=digit**2;
    s=s+squares;
    n=Math.floor(n/10)
}
console.log(s);
