function gonoVote(array) {
    //write your code here
    let haVote =[];
    let naVote =[];
    console.log(array)
   if (array.every(i => typeof i === 'string')){
    for (let i = 0; i < array.length ; i++ ){
        if(array[i] === 'ha'){
         haVote.push(array[i]);
        }
        else if (array[i] === 'na'){
            naVote.push(array[i])
        }
   }
   }
   else {
     return "Invalid"
   }

   if (haVote.length > naVote.length){
    return true;
   }
   else if (haVote.length === naVote.length){
    return "equal"
   }
   else{
    return false;
   }
   
    
}

const num = [1,2,3,2,1]
const votes =['ha','ha','ha','ha','na','na','na','na','na'];
let count = gonoVote(votes)
console.log(count)