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

    if (typeof text === 'string' && !/[a-zA-Z0-9]/g.test(text)){
      let output = {
      "longestWords": [],
      "resultText": "",
      "totalChars": 0
      }
      return output
    }

    else if (typeof text === 'string'){
      let cleanText = text.replace(/[^a-zA-Z0-9 ]/g, "")
      let words = cleanText.split(" ");
      let longest = '';
let secondLongest= '';
let thirdLongest = '';
let firstWord = '';
 let secondWord = '';

if (words.length < 3){
 for (let i= 0; i < words.length; i++){
    let word = words[i];
    if (word.length > firstWord.length ){
      secondWord=firstWord;
      firstWord=word
    }
    else if(word.length > secondWord.length){
      secondWord=word;
    }
 }

   
  let longestWord= [firstWord, secondWord];
  let resultText = longestWord.join(" ");
  let textChar = resultText.length;

  let finalOutput={
    "longestWords": longestWord,
    "resultText": resultText,
    "totalChars": textChar
  }
  return finalOutput;

  }

else {

for (let i = 0; i < words.length; i++){
  let word = words[i];
  if (word.length > longest.length){
    thirdLongest=secondLongest;
    secondLongest=longest;
    longest=word;
  }
  else if (word.length > secondLongest.length){
    thirdLongest =secondLongest;
    secondLongest=word;
  }
  else if(word.length > thirdLongest.length){
    thirdLongest = word;
  }


  
}

let longestWord= [longest , secondLongest, thirdLongest ];
  let resultText = longestWord.join(" ");
  let textChar = resultText.length;

  let finalOutput={
    "longestWords": longestWord,
    "resultText": resultText,
    "totalChars": textChar
  }
  return finalOutput;
}
    }

  else{
    let output = {
      error: "Invalid input"
    }
    return output
  }

};


let str = 'Optimization';
console.log(textOptimizer(str));