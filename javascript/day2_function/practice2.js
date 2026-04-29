// using  function 
// anonymous function
// anonymous arrow function
// for each


// 1) print element in the array


// function count (num){
//     for (let i = 1;i<=num.length;i=i+1){
//         console.log(i)
//     }
// }
// count([1,2,3,4,5,6])



// let number = function(num){
//     for (let i = 1;i<=num.length ;i++ ){
//         console.log(i)
//     }
// }
// number([1,2,3,4,5,6])



// let value = (arr) =>{
//     for (let i =1;i<=arr.length;i++){
//         console.log(i)
//     }
// } 
// value([1,2,3,4,5])




// let number = [1,2,3,4,5,6]

// function one(element){
//     console.log(element)
// }
// number.forEach(one)



// number = [1,12,3,4,5,6]

// number.forEach((i,j) => {
//     console.log(j,i)
// })


// 2) count  the array



// function count(arr){
//     var count =0
//     for (let i = 1 ;i<=arr.length;i=i+1){
//         count = count+1
//     }
//     console.log(count)
// }
// count([1,2,4,5,6,2])



// let number = function(one){
//     count = 0 
//     for (let i=1;i<=one.length;i=i+1){
//         count = count +1
//     }
//     console.log(count)
// }
// number([1,2,3,4,55,6,6,5])



// let number = (arr) => {
//     count = 0 
//     for (let i = 1 ;i<=arr.length ;i=i+1){
//         count += 1
//     }
//     console.log(count)
// }
// number([1,2,3,4,5,6])


// number=[1,2,3,4]
// let count = 0
// number.forEach((i) =>{
//     count +=1
// }) 
// console.log(count)


// 3) average  the array


// function average(one){
//     let count =0 
//     let sum = 0
//     for (let i=0;i<one.length;i=i+1){
//         count = count +1
//         sum = sum +one[i]
//     }
//     let avg = sum / count
//     console.log(avg)
// }
// average([10,20,30])



// let average = function(arr){
//     let sum = 0
//     let count =0 
//     for (let i = 0;i<arr.length;i++){
//         count +=1
//         sum = sum +arr[i]
//     }
//     avg = sum / count 
//     console.log(avg)
// }
// average([10,20,30])



// let number = (arr) => {
//     let count= 0
//     sum = 0
//     for (let i = 0 ; i< arr.length ; i=i+1){
//         count += 1
//         sum +=arr[i] 
//     }
//     avg = sum / count
//     console.log(avg)
// }
// number([10,20,30])


// number  = [10,20]

// let count =0 
// let sum = 0
// number.forEach((i) => {
//     console.log(j,number)
//     count = count +1
//     sum = sum + i
// })
// let avg = sum / count
// console.log(avg)







// map function
// filter function 
// reduce function




// let num = [1,2,3,4,5]
// number = num.map((i) =>{
//     return i= i*2
// })
// console.log(number)


// let num = [1,2,3,4,5]
// number = num.map((i)=> i*2)
// console.log(number)






// let num = [12,2,3,4,5]
// number = num .filter(function(i){
//     return i%2 == 0
// })
// console.log(number)


// let num = [2,3,4,5,5]
// number = num.filter((i) => i%2==0)
// console.log(number)




// let num = [1,2,3,4,5]
// let number  = num.reduce((sum,i) =>{
//     return sum = sum +i 
// },0)
// console.log(number)

// let num = [1,2,3,4,5]
// let number = num.reduce((i,sum) => sum = sum +i ,0)
// console.log(number)


// arr=[12,2,3,4]
// function num(arr){
//     for (let i=0;i<arr.length;i++){
//         console.log(arr[i])
//     }
// }
// num([12,2,3,4])



// arr=[12,2,3,4]
// arr.forEach((i,j) => {
//     console.log(i,j)
// });



// function finishReading(taskAfterReading) {    //taskAfterReading=?
//     console.log("I finished reading!");
//     taskAfterReading(2,3);    ////now it has
// }

// finishReading((a,b) => {
//     console.log(a+b);    /// finishReading(8)
// });



// let marks = [100, 90, 80, 50, 70]


// let pass_or_fail = (mark) => {
//     if (mark > 60) {
//         console.log("PASS");
//     }
//     else {
//         console.log("FAIL")
//     }
// }
// marks.forEach(pass_or_fail)



// marks.forEach((mark,j) => {
//     if (mark > 60) {
//         console.log(mark,j, "pass");
//     }
//     else {
//         console.log(`${mark}`, `${j}`, "fail")
//     }
// })


// filter get me array of marks who scored more than 60

// filter function
// let pass_marks = marks.filter( (mark) => {
//   if (mark > 60) {
//     return true;
//   }
//   else{
//     return false;
//   }
// })


// let marks=[90,90,80];
// let pass_marks = marks.filter( mark => mark > 60);
// console.log(pass_marks)

// let mark=[90,90,80];
// let num=["ramya","saru","gopi"];


// function bum(mark,num){
//     for (let i = 0 ; i < mark.length; i++){
//         console.log(mark[i], num[i]);
//     }
// }
// bum(mark,num);


// using call back function

// let value = (mar) =>{
//     console.log("ramya")
//     setTimeout(() =>{
//       mar(1) 
//     },3000)
    
// }

// function mark(a){
//     console.log(a)
// }

// value(mark)
