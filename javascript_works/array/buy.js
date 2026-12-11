var price=[7,1,5,3,6,4]

var max_price=0

for(let i=0;i<price.length-1;i++){

   for(let j=i+1;j<price.length;j++){

      let curprofit=price[j]-price[i]

      if (curprofit>max_price){

         max_price=curprofit
      }

   }

}
console.log(max_price);