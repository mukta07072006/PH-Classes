/**
 * @param {string[]} votes
 * @returns {boolean|string}
 */
function yesNoVote(votes) {
    // Your code here
    if (Array.isArray(false) || votes === undefined || votes === null){
        return "Invalid"
    }
    let haVote = [];
    let naVote =[];
    for (let i = 0; i < votes.length; i++){
        if (votes[i] === "yes"){
            haVote.push(votes);
        }
        else if (votes[i] === "no"){
            naVote.push(votes);
        }
        else{
            return "Invalid"
        }
    }

    if (haVote.length > 0 || naVote.length > 0){
        if (haVote.length >= naVote.length){
        return "true"
    }
    else{
        return "false"
    }

    }
    else{
        return "Invalid"
    }

    
}

console.log(yesNoVote(null))