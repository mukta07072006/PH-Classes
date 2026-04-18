let count = document.getElementById('count');
const btn = document.querySelectorAll('.btn-cart');

btn.forEach( butoon =>{
    butoon.addEventListener('click', function(){
        let currentCount = parseInt(count.innerText);
        currentCount++;
        count.innerText = currentCount;
        // alert('Item Added to cart')
    })
})


let cart = [];

const cartBtn = document.querySelectorAll('.add-cart');
cartBtn.forEach( btn => {
    btn.addEventListener('click', function(e){
        const cartInfo = e.target.closest('.parent')
        // console.log(cartInfo)
        const productName = cartInfo.querySelector('.productName').innerText;
        const productPrice = cartInfo.querySelector('.productPrice').innerText;
        let quantity = 1;

        const product = {
            productName,
            productPrice,
            quantity
        }
        addCart (product);

        

    })
})


function addCart(product){
    const existingCheck = cart.find(item => item.productName === product.productName);
    if (existingCheck){
        existingCheck.quantity++;
    }
    else{
        cart.push(product)
    }

    // console.log(cart)
    updateCart()

}


const cartDiv = document.getElementById('cartItems');
const totalQuantity = document.getElementById('totalQuantity');
const totalPrice = document.getElementById('totalPrice');



function updateCart(){
    cartDiv.innerHTML = '';
    let totalQ = 0;
    let totalP = 0;

    cart.forEach(item =>{
        totalP = totalP + (item.productPrice * item.quantity);
        totalQ = totalQ + item.quantity;

        const newDiv = document.createElement('div');
        newDiv.innerHTML = `
        ${item.productName} (X ${item.quantity}) - $ ${item.productPrice * item.quantity}
        <button>Remove</button>`
        console.log(newDiv);
        cartDiv.appendChild(newDiv);
    })

    totalQuantity.innerText = totalQ;
    totalPrice.innerText = totalP;
}




