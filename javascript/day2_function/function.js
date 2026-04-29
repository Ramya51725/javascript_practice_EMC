function add(a,b){
    return (a+b)
}
console.log(add(1,2))


//anonymous function

let num = function(a,b){
    return a+b
}
console.log(num(1,3))



//anonymous function  arrow

let num1 = (a,b) =>{
    return a+b 
}
console.log(num1(1,4))




value = [1,2,3,4,5]
function find(value){
    for (i of value){
        if (i%2==0){
            console.log(i,"even")
        }
        else{
            console.log(i,"odd")
        }
    }
}
find(value)


value = [1,2,3,4,5]
let num2 = function(value){
    for (i of value){
        if(i%2==0){
           console.log(i,"even")
        }
        else{
            console.log(i,"odd")
        }
    }
}
num2(value)





value = [2,3,4,56,6]

var num3 = (value) => {
    for (i of value){
        if (i%2==0){
            console.log(i,"even")
        }
        else{
            console.log(i,"odd")
        }
    }
}
num3(value)
 



