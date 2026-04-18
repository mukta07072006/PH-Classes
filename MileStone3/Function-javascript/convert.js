function inchToFeet (inch){
    const feet = inch / 12 ;
    const onlyFeet = parseInt(feet);
    const remainingInch = inch % 12;
    const result = onlyFeet + ' ft ' + remainingInch + ' inch. ';
    return result;
}
let height = 75;
const myHeight = inchToFeet(height);
console.log(myHeight);