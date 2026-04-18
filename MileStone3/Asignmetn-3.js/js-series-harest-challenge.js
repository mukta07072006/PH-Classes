/**
 * @param {string} text
 * @return {{
 *   longestWords: string[],
 *   resultText: string,
 *   totalChars: number
 * } | { error: string }}
 */
function textOptimizer(text) {
    // Write your code here
     if (typeof text !== 'string'){
        return {
            error: "Invalid input"
        }
    }

    if (typeof text === 'string' && !/[a-zA-Z0-9]/g.test(text)){
      let output = {
      "longestWords": [],
      "resultText": "",
      "totalChars": 0
      }
      return output
    }

    let cleanText= text.replace(/[^a-zA-Z0-9 ]/g, "");
    let words = cleanText.split(" ");

    let realWords = [];
    for (let i = 0; i < words.length; i++){
        if (words[i] !== ""){
            realWords.push(words[i])
        }
    }

    if (realWords.length === 0){
        return {
            error: "Invalid Input"
        }
    }
    // console.log(realWords.length);
    // console.log(realWords[i]);

    let firstlen = 0;
    let secondlen = 0;
    let thirdlen = 0;
    
    for (let i = 0; i < realWords.length ; i++){
        let len = realWords[i].length;
        if (len > firstlen ){
           thirdlen = secondlen;
           secondlen = firstlen;
           firstlen=len
        }
        else if (len > secondlen){
            thirdlen=secondlen;
            secondlen=len;
        }
        else if(len > thirdlen){
            thirdlen=len
        }
    }
    // console.log(firstlen)

    let longestwords= [];
    for (let i = 0; i < realWords.length; i++){
        let word = realWords[i];
        if (word.length === firstlen || word.length === secondlen || word.length === thirdlen ){
            longestwords.push(word)
        }
    }
    longestwords.sort(function(a, b){
        return b.length - a.length
    })

    let final= longestwords.slice(0,3)
    
    let resultText = final.join(" ");

    return{
        "longestWords": final,
        "resultText": resultText,
        "totalChars": resultText.length
    }

};