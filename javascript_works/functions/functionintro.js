function fibonacci(lim){
    let prev=0
    let cur=1

    for (let i=1;i<=lim;i++){
       
        next=prev+cur
        console.log(next);
         prev=cur
         cur=next       
    }
}
fibonacci(12)

/// isfibonacci number

function fibonacci(num){

    let prev=0
    let cur=1
    let next=0
    let fibnum=false

    while (next<=num){ 
        next=prev+cur
        prev=cur
        cur=next

        if (next == num){
            fibnum=true
            break
            
        } 
    } 
    console.log(fibnum==true?"fibonacci number":"not fibonacci number");
    
}
fibonacci(8);
fibonacci(9);