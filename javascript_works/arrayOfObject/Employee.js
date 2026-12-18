var Employees=[
        {"id":1,"name":"Arjun","department":"AI_Development","salary":45000,"experience":"1 Years"},
        {"id":2,"name":"Arnold","department":"Python_Development","salary":35000,"experience":"2 Years"},
        {"id":3,"name":"Arnold","department":"Django_Development","salary":55000,"experience":"3 Years"},
        {"id":4,"name":"Arnold","department":"Java_Development","salary":25000,"experience":"1 Years"},
        {"id":5,"name":"Arnold","department":"React_Development","salary":50000,"experience":"4 Years"},
    ]

var allemployee=Employees.map(o=>o.name)
console.log(allemployee);

var allsalary=Employees.map(o=>o.salary)
console.log(allsalary);

var salaryfilter=Employees.filter(o=>o.salary>25000).map(o=>o.name)
console.log(salaryfilter);

var highestexp=Employees.filter(o=>o.experience>"2 Years").map(o=>o.name)
console.log(highestexp);

var salary=Employees.filter(o=>o.salary>25000 && o.experience<"1 Years").map(o=>o.name)
console.log(salary);

Employees.sort((o1,o2)=>o2.experience-o1.experience)
console.log(Employees);

