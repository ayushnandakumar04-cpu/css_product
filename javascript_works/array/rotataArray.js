function rotate(numbers){
    
    k=1

   for(let i=1;i<=k;i++){
        let lastElement=numbers.pop()
        numbers.unshift(lastElement)
    }
    console.log(numbers);
}
numbers=[10,20,30,40]
rotate(numbers)