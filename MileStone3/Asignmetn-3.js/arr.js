/**
 * @param {number[]} arr
 * @returns {string} 
 */
function isBalanced(arr) {
  // Write your logic here
  let unique= [];
  let firstNumber = [];
  let secondNumber= [];

  for (const item of arr){
    if (unique.includes(item) === false){
      unique.push(item);
    }
  }
 
  
    for (const numbers of arr){
    if (numbers === unique[0]){
      firstNumber.push(numbers)
    }
    else if (numbers === unique[1]){
      secondNumber.push(numbers)
    }
  }
  if (firstNumber.length=== 3 && secondNumber.length === 2 || firstNumber.length == 2 || secondNumber.length ===3 && unique.length <= 2 ){
    return "Balanced"
  }
  else {
    return "Not Balanced"
  }
  
  
}

console.log(isBalanced([2, 2, 2, 3, 4]))