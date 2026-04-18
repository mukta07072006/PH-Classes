function analyzeText(str) {
    // Your code here
    const words = str.split(" ");
    const joined = str.replaceAll(" ", "");
    // console.log(joined)
    let longestWord = "";
    console.log(words)

    for (let i = 0; i < words.length ; i++){
        if (words[i].length > longestWord.length){
            longestWord = words[i];
        }
    }

    const result = {
        longword: longestWord,
        token: joined.length
    }

    return result;

}

const output = analyzeText("I Love You");
console.log(output)