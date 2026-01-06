//create a function that take another function as a argument and call it another 3 second.
// function one(callback) {
//     console.log("Start processing...");
     
//     setTimeout(callback,3000);
   
// }
// one (function() {
//     console.log("Processing complete after 3 seconds");
//     setTimeout(one,4000);
// })


// write a function that usees clouseres to create a counter

// function createCounter() {
//     let count = 0;
//     return function() {
//         count++;
//         console.log(count);
//     }
// }
// var counter = createCounter();
// counter();

//limit the function call to 4

// function limit(fn,time)
// {
//     let count = 0;
//     return function() 
//     {
//         if (count < time) {
//             count++;
//             fn();
//         }
//      }
         
// }
   
// var limitedFn = limit(function() {
//     console.log( " times");
// },4);
// limitedFn();
// limitedFn();


// crete a function that takes callback and ececute it after very n seconds infinetely

// function executeAfterInterval(callback, n) {
//     setInterval(callback, n );
// }
// executeAfterInterval(function() {
//     console.log("Executed after every 2 seconds");
// }, 2000);

// implement a function that take a callback and only executes it onece

function executeOnce(callback) {
    let executed = false;
    return function() {
        if (!executed) {
            executed = true;
        }
    }

}
var runOnce = executeOnce(function() {
    console.log("This will only run once");
});
runOnce();