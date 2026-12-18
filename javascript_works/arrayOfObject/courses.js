var courses=[
        {"id":1,"title":"devops master","duration":5,"rating":7,"price":650},
        {"id":2,"title":"ai master","duration":7,"rating":9,"price":1650},
        {"id":3,"title":"ai django","duration":6,"rating":9,"price":1850},
        {"id":4,"title":"mearn","duration":6,"rating":9,"price":1450},
        {"id":5,"title":"pytho zero to hero","duration":4,"rating":7,"price":1000},
    ]

// var allcourses=courses.map(o=>o.title)
// console.log(allcourses);

// var allprice=courses.map(o=>o.price)
// console.log(allprice);

// var all=courses.filter(o=>o.price>1500).map(o=>o.title)
// console.log(all);

// var highestrating=courses.filter(o=>o.rating>7).map(o=>o.title)
// console.log(highestrating);

// var ratefilter=courses.filter(o=>o.rating>7 && o.price<1000).map(o=>o.title)
// console.log(ratefilter);

// courses.sort((o1,o2)=>o2.price-o1.price)
// console.log(courses);

var CostlyCourse=courses.reduce((o1,o2)=>o1.price>o2.price?o1:o2)
console.log(CostlyCourse);
