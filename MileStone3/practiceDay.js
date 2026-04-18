const bookPrice = 200;
var isRegularCustomer = false;


if (bookPrice >= 300 && isRegularCustomer == true){
    const discount = bookPrice * 10 /100;
    const finalPrice = bookPrice - discount;
    console.log("You got a discount of:", discount);
    console.log("Final Price:", finalPrice)
    console.log("Thank you for being a regular customer!");
}
else if (bookPrice < 300){
    const discount = bookPrice * 5 /100;
    const finalPrice = bookPrice - discount;
    console.log("You got a discount of:", discount);
    console.log("Final Price:", finalPrice)
}
else {
    console.log("No discount applied. Final Price:", bookPrice);
}