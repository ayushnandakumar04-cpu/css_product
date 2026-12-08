//w.a.p display largest number in a digit
// sample input1: number=392
// output:9
// sample input1: number =100
// output: 1

var n=392

var mun=0


while(n!=0){

    let digit=n%10

    if(digit>mun){
        mun=digit
    }
    
    n=Math.floor(n/10)
}

console.log(mun);

//smallest digit

var num=3452;

var min=num%10;

while(num!=0){

    let digit=num%10

    if(digit<min){
        min=digit
    }

    num=Math.floor(num/10);
    
}

console.log(min);
