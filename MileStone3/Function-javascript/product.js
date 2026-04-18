// const product = [
//     {name: 'Bag' , price: 2000},
//     {name: 'Pen' , price: 100},
//     {name: 'Book' , price: 250},
//     {name: 'MakeUp' , price: 1900},
//     {name: 'Lipstick' , price: 3330},
//     {name: 'Pant' , price: 550}
// ]

// function totalOfProduct(products){
//     let sum = 0;
//     for (const items of products){
//         sum = items.price + sum;
//     }
//     return sum;
// }


// const productsTotal = totalOfProduct(product);
// console.log(productsTotal)


const product = [
    {name: 'Bag' , price: 2000, quantity:3 },
    {name: 'Pen' , price: 100, quantity: 2},
    {name: 'Book' , price: 250, quantity: 1},
    {name: 'MakeUp' , price: 1900, quantity: 3},
    {name: 'Lipstick' , price: 3330, quantity: 2},
    {name: 'Pant' , price: 550, quantity: 1}
]

function totalOfProduct(products){
    let sum = 0;
    for (const items of products){
        const priceWithQuantity = items.price * items.quantity;
        sum = sum + priceWithQuantity;
    }
    return sum;
}


const productsTotal = totalOfProduct(product);
console.log(productsTotal)