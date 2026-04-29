// print numbers from 1 to n

// for (let i=1;i<=15;i++)
// {
//     console.log(i)
// }

// print numbers from n to 1

// for (let i=15; i>=1;i=i-1)
// {
//     console.log(i)
// }


// sum of numbers from 1 to n

// let n=5
// let sum=0
// for (let i=1 ;i<=n;i=i+1)
// {
//     sum=sum+i
// }
// console.log(sum)


// check number is odd or even

// let num=12
// if (num%2==0){
//     console.log("Even")
// }
// else {
//     console.log("odd")
// }

// print even numbers

// let num=15
// for (let i=1;i<=num;i=i+1)
// {
//    if(i%2==0)
//        { 
//          console.log(i)
//         }
//   
// }

// state of rain

// let rain=false 
// if (rain)
// {
//     console.log("bring umbrella")
// }
// else{
//     console.log("Not needed")
// }


// access the list element

// let fruits = ["apple", "banana", "cherry"]
// for (let i=0;i<fruits.length;i=i+1)
// {
//     console.log(fruits[i])
// }



// sum of element in a list

// let num=[1,2,3,4,5]
// sum=0
// for (let i=0;i<num.length;i=i+1)
// {
//     sum=sum+num[i]
// }
// console.log(sum)









// function title(nam)
// {
//    let first_char=0
// let s=""
// let last_char=nam.length-1
// for (let i=0 ; i<nam.length;i=i+1)
// {
//     if (i==first_char)
//     {
//         continue
//     }
//     else if (i==last_char)
//     {
//         continue
//     }
//     else 
//     {
//         s=nam[i]+s 
//     }
// }
// console.log(s)
// }
// title("python")


// Replace all the elements in the odd index with zero.

// function index_calculate(a)
// {
//    for (i=0;i<a.length;i=i+1)
// {
//     if (i%2!=0)
//     {
//         a[i]=0
//     }
// }
// console.log(a)
// }
// index_calculate([4, 1, 2, 3, 5])


function lists(list1,list2)
{
let count1=0
let sum1=0
let count2=0
let sum2=0
for(let i=0;i<list1.length;i=i+1)
{
    count1=count1+1
    sum1=sum1+list1[i]
}
avg1=sum1/count1 
for(let i=0;i<list2.length;i=i+1)
{
    count2=count2+1
    sum2=sum2+list1[i]
}
avg2=sum2/count2
if (avg1==avg2)
{
    console.log("Both are equal")
}
if (avg1>avg2)
{
    console.log(list1)
}
else{
    console.log(list2)
}
}
lists([1,2,3,4,5],[1,2,3,4,5])

