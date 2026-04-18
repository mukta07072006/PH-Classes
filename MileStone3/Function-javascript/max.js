const num1 = 200;
const num2 = 94;
const num3 = 112;





//using conditional


if (num1 > num2 && num1 > num3){
    console.log("max number is : ", num1)
}
else if(num2 > num1 && num2 > num3){
     console.log("max number is : ", num2)
}

else{
    console.log("max number is : ", num3)
}




//using function


function maxIdentifier (num1 , num2){
    if (num1 > num2){
    const result = num1;
    return result;
}
else {
    const result = num2;
    return result;
}

}

const whichMax = maxIdentifier(20, 30);
console.log(whichMax);



// array


const numbers = [1,4,2, 72, 6,7,23,45];

function getMax(numbers){

    let max = numbers[0];
    for (const num of numbers){
        if (num > max){
            max = num;
        }
    }
    return max;

}

const maxIs = getMax(numbers)
console.log(maxIs)
