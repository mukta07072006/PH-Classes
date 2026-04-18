function finalScore(omr) {
    //write your code here
    if (omr.right+omr.wrong+omr.skip === 100){
    let wrongNumbers = omr.wrong/2;
    let finalScore= omr.right + wrongNumbers;
    return finalScore;
    }
    else{
        return 'Invalid'
    }

}
let omr ={
    right: 80,
    wrong: 10,
    skip: 10
}
const test =finalScore(omr);
console.log(test)