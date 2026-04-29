// example of promise


Ishalwathere = false

function wait_in_queue(){
    return new Promise ((resolve,reject) => {
        setTimeout(()=>{
            if (Ishalwathere) {
                resolve ("buy 1/2 lg halwa")
            }
            else{
                reject("Finish halwa")
            }
        },1000)
    })
}

function buyhalwa(){
    wait_in_queue().then((messege)=>{
        console.log(messege)
    })
    .catch((error)=>{
        console.log(error)
    })
    .finally(()=>{
        console.log("Go home")
    })
}

buyhalwa()
