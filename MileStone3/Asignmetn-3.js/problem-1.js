function newPrice(currentPrice, discount) {
    // Your code here
    if (!isNaN(currentPrice) && !isNaN(discount) && discount > 0 && discount <100){
        percentageValue = 100 - discount;
        discountedPrice = currentPrice * percentageValue / 100;
        let finalPrice= discountedPrice.toFixed(3);
        return finalPrice;
    }
    // else if (isNaN(currentPrice) === true || isNaN(discount) === true){
    //     return "Invalid"
    // }
    else {
        return "Invalid"
    }

}

const myPrice = newPrice("1000", 20);
console.log(myPrice)

