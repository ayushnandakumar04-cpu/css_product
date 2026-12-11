var numbers=[100,200,300,100]
//           0    1   2   3

console.log(numbers.indexOf(100))
console.log(numbers.lastIndexOf(100));

console.log(numbers.includes(300));


// for(let num of numbers){
//     console.log(num);

// }

// numbers.push(500)

// console.log(numbers);


// numbers.pop()

// console.log(numbers);

//numbers.unshift(10)

// numbers.shift()

// console.log(numbers);

// numbers.reverse()

// console.log(numbers);

// portion=numbers.slice(0,2)

// console.log(portion);

// console.log(numbers);

numbers.splice(2,0,5000)

console.log(numbers);
