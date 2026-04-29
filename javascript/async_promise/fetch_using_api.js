fetch("https://jsonplaceholder.typicode.com/users")
.then((response) => {
    console.log(response.json())
   if(!response.ok){
     throw new Error ("User not found")
   }
    return (response.json())
})
.then((data) =>{
    // console.log(data)
})
.catch((e) =>{
    // console.log(e.message)
})



// async function fetchdata(){
//     try {
//         let result = await fetch("https://jsonplaceholder.typicode.com/users/ghjk",{
//             method :"GET"
//     })
//         if (!result.ok){
//             throw new Error ("User not found")
//         }
//         else {
//             let data = await result.json()
//             console.log(data)
//         }
//     }
//     catch (e){
//         console.log("Error: "+e.message)
//     }
// }

// fetchdata()
