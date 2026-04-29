// same as halwa example



Ishalwathere = false

function halwa_in_queue(){
    return new Promise((resolve,reject) =>{
        setTimeout(()=>{
            if(Ishalwathere){
                resolve("buy 1/2 kg halwa")
            }
            else{
                reject ("Finish halwa")
            }
        },1000)
    })
}

async function buyhalwa(){
    try{
    result = await halwa_in_queue()
    console.log(result)        
    }
    catch(error){
        console.log(error)
    }
}

buyhalwa()