const numbers = [1,2,3,4,5,6,7,8];

const revNum = [];
for (const num of numbers){
    revNum.unshift(num);
}

console.log(revNum);
reverse = [];
for (let i = 0; i <numbers.length; i++){
    const num = numbers[i];
    reverse.unshift(num);
}
console.log(reverse);