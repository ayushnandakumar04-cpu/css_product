# floor division
math.floor(327)

## looping

```
EG1:
for(initializations;condition;increment;)


EG2:
for (let i=50,i<=100,i++){
    console.log(num)
}

```
## functions

EG1:
```

function add number(num1,num2){

    console.log(num)
}

{
    console.log(num1>num2?num1:num2)->ternery operator

    ?-represent true,:-represent false
}

```
### array methods

#### push 
numbers.push->by using append in js

var number=[10,20,30]

numbers.push(40)

log(numbers) // [10,20,30,40]

#### pop
remove value from end->pop()

var num

num.pop()

log(num)//[10,20]

#### indexOf
first value index

#### lastindexOf

last value index
unshift(values)
includes(value)

indexOf(value)
lastIndexOf(value)

slice(start,end)
splice(start,deletecount,element)

reverse()

## Lambda ->arrow function

(num1,num2)=>num1+num2
(num)=>num**3

# hoisting

means only keyword function includes which the function keyword should be on the top while runtime

map()-one obj to other object ex-all batch
filter()-only condition obj ex-mca batch
reduce()-for reducing all values into one value

arr.sort((num1,num2)=>num1.num2)

if num1 small to bring infront ascending order

sort((a,b)=>b-a)-descending order placed fast considering bigger

## jsObject

var variable_name={"attribute":"value","attribute":"value"}

to call value:
variable_name:attribyte/variable_name["attribute"]

to get all keys and values

for (let [u,v] of Object.entrieS(romanobj){consle.log(k,v)})