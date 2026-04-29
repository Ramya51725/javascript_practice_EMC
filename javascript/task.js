const Products = [
    {
        id: 'S01',
        name: 'ErgoChair Pro',
        category: 'Furniture',
        price: 299,
        stock: 12,
        rating: 4.8,
        tags: ['office', 'ergonomic']
    },
    {
        id: 'E05',
        name: 'UltraWide Monitor',
        category: 'Electronics',
        price: 450,
        stock: 5,
        rating: 4.5,
        tags: ['tech', 'gaming', 'work']
    },
    {
        id: 'K12',
        name: 'AirFryer 3000',
        category: 'Kitchen',    
        price: 120,
        stock: 0,
        rating: 4.2,
        tags: ['home', 'cooking']
    },
    {
        id: 'E09',
        name: 'Noise-Canceling Buds',
        category: 'Electronics',
        price: 199,
        stock: 25,
        rating: 4.7,
        tags: ['tech', 'music', 'travel']
    },
    {
        id: 'S15',
        name: 'Standing Desk',
        category: 'Furniture',
        price: 550,
        stock: 8,
        rating: 4.9,
        tags: ['office', 'work']
    },
    {
        id: 'K02',
        name: 'Espresso Machine',
        category: 'Kitchen',
        price: 850,
        stock: 3,
        rating: 4.6,
        tags: ['home', 'coffee']
    },
    {
        id: 'E11',
        name: 'USB-C Hub',
        category: 'Electronics',
        price: 45,
        stock: 50,
        rating: 4.0,
        tags: ['tech', 'accessory']
    }
];


// const furniture = Products.filter((product)=>{
//     return  product.category == "Furniture" && product.price > 300
// })
// console.log(furniture)



// const productprice = Products.map((product)=>{
//     return `${product.name} - $${product.price}`
// })

// console.log(productprice)

// const capital = Products.map((product) =>{
//     return product.tags.map((tag) => tag.toUpperCase())

// })

// console.log(capital)


// let num = marks.reduce((sum,i)=> sum+i ,0)
// console.log(num)
    


// const sumprice = Products.reduce((total, product) =>{
//     return total = total + product.price * product.stock 
//  },0)

// console.log(sumprice)

// const includetag = Products.filter((product)=>{
//     for (let tag of product.tags){
//         if(tag == "work"){
//             return true
//         }
//     }
//     return false 
// })

// console.log(includetag)



// console.log(sumprice)

const includetag = Products.filter((product)=>{
    for (let tag of product.tags){
        if(tag == "work"){
            return true
        }
    }
    return false 
})

const total = includetag.reduce((sum ,tagprice)=>{
    return sum = sum+ tagprice.price 
},0)

console.log(total/includetag.length)