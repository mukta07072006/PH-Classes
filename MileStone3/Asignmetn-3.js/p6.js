let str = "i love bangladesh and go to us";

function firstThreeLongestWord(str){
  let words = str.split(" ");
// console.log(words);


let longest = '';
let secondLongest= '';
let thirdLongest = '';

for (let i = 0; i < words.length; i++){
  word = words[i];
  if (word.length > longest.length){
    thirdLongest=secondLongest;
    secondLongest=longest;
    longest=word;
  }
  else if (word.length > secondLongest){
    thirdLongest =secondLongest;
    secondLongest=word;
  }
  else if(word.length > secondLongest){
    thirdLongest = word;
  }


 
}
 let longestWord= [longest , secondLongest, thirdLongest ];
  let resultText = longestWord.join(" ");
  let textChar = resultText.length;

  

  return {
    longestWord,
    resultText,
    textChar,
    
  }
}

// function firstThreeLongestWord(str) {
//   // Clean and split words
//   const words = str.trim().split(/\s+/).filter(Boolean);
//   const sorted = [...words].sort((a, b) => b.length - a.length);
//   const longestWords = sorted.slice(0, 3);
//   const resultText = longestWords.join(" ");
//   const totalChars = resultText.length;

//   return {
//     longestWords,
//     resultText,
//     totalChars,
//   };
// }

console.log(firstThreeLongestWord(str));