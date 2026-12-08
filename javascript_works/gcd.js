n1=9;
n2=8;

while(n2!=0){
    temp=n2;
    n2=n1%n2;
    n1=temp;
}
console.log("gcd of two num",n1);
