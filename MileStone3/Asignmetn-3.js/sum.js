/**
 * @param {number[]} nums
 * @return {number}
 */
var sumOfPositives = function(nums) {
    // Write your code here
    let sum=0;
    if (Array.isArray(nums)){
        let positiveNumbers= [];
    let negativeNumbers=[];
    for (let i = 0; i < nums.length; i++){
        if (nums[i] >= 0){
            positiveNumbers.push(nums[i]);
        }
        else{
            negativeNumbers.push(nums[i])
        }
    }
    
    for (let i = 0; i< positiveNumbers.length; i++)
        sum = positiveNumbers[i]+sum
    }
    return sum;
};

console.log(sumOfPositives([2,4,-9]))