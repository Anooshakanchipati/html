// while
// let a=0;
// let sum=0;
// while (a<=5)
// {
//   sum=sum+a;
//   a++;
// }
// console.log(sum);


// let i=5;
// while(i>1)
// {
//   console.log(i)
//   i--;
// }
// console.log(i)

// let count=[];
// let j=5;
// while(j>0)
// {
//   count.push(j);
//   j--;
// }
// console.log(count);


// do while loop
// let total=0;
// let i=1;
// do {
//   total=total+i;   // total += i;
//   i++;
// }while(i<=5);
// console.log(total);


// for
// for (let i=1;i<=5;i++)
// {
//   console.log(i);
// }

// let a=[3,6,7,4,7];
// let b=[];
// for (let i=0;i<a.length;i++)
// {
//   b.push(a[i]*2);
 
// }
// console.log(b);

// let food=["apple","banana","grapes"];
// let newFood=[];
// for(let i=0;i<food.length;i++)
// {
//   newFood.push(food[i].toUpperCase());
// }
// console.log(newFood);

// let newflowers=[];
// let flowers=["rose","jasmine","lily","tulip","daisy"];
// for (let i=0;i<flowers.length ;i++)
// {
//   newflowers.push(flowers[i]);

//   if (flowers[i]==="tulip")
//   {
//   break;
  
//   }
// }
// console.log(newflowers);
// let newflowers = [];
// let flowers = ["rose", "jasmine", "lily", "tulip", "daisy"];

// for (let i = 0; i < flowers.length; i++) {

//   newflowers.push(flowers[i]); // add first

//   if (flowers[i] === "tulip") {
//     break;   // then stop
//   }
// }

// for each
// let city=["bangalore","mumbai","delhi","chennai"]
// let newCity=[];
// for (let c=0;c<city.length;c++)
// {
//   if (city[c]==="delhi")
//     continue;
//   newCity.push(city[c]);

// }
// console.log(newCity);


// for of
// let numbers=[1,2,3,4,5]
//  let smallNumbers=[];
// for (const num of numbers)
// {
//    if (num===4)
//    {
//     break;
//    }
//     smallNumbers.push(num);
// }
// console.log(smallNumbers);

// const colors = ['red', 'green', 'blue', 'yellow'];
// for (const color of colors) {
//   console.log(color);
// }

// const info={username:"Anusha",
//             age:22,
//             city:"Bangalore",
//             profession:"developer"}
// for (const key in info)
// {
//   console.log(`key: ${key}, value: ${info[key]}`)
// }
let fruits=["apple","banana","grapes"]
fruits.forEach(fruits=>{
  console.log(fruits)
})

