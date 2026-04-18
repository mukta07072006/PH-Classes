function oddAvg(numbers){
    //  console.log(numbers);
    let oddNum =[];
    for (const number of numbers){
        if (number % 2 === 1){
            oddNum.push(number);
        }
    }
    // console.log(oddNum);
    let sum = 0;
    for (const number of oddNum){
        sum = sum + number;
    }
    // console.log(sum);

    const lentOfOdd = oddNum.length;
    const result = sum / lentOfOdd;
    return result;
}

const numbers = [2,6,7,8,9,3];
const avg = oddAvg(numbers);
console.log("The avg of your array is: " + avg);