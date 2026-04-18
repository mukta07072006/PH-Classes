let numbers= [1,2,3,4,5]


// let doubled=[]
// for(num of numbers){
//     doubled.push(num+2)
// }

const doubled = numbers.map(num => num*2)
console.log(doubled);