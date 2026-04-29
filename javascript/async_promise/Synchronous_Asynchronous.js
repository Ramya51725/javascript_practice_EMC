// synchronous


// console.log("Task 1");
// for (let i = 0; i < 10000000000; i++) {
//     console.log("task 2")
// } // Simulate a heavy computation
// console.log("Task 3");




// Asynchronous


// console.log("Task 1");
// setTimeout(() => {
//   console.log("Task 2"); // Runs after Task 3
// }, 1000);
// console.log("Task 3");


// function fetchData(a) {
//   setTimeout(() => {
//     const data = "Fetched data";
//     a(data); // Executes the callback after fetching data
//   }, 1000);
// }

// fetchData((result) => {
//   console.log(result); // Logs "Fetched data" after 1 second
// });







// example with async await


// async function callme(){
//   try{
//   var result = await new Promise ((resolve,reject) =>{
//     setTimeout (()=>{
//       resolve ("done")
//     },2000)
//   })
//   console.log(result)
//   }
//   catch (e){
//     console.log("error",e)
//   }
// }

// callme()