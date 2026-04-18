let str = 'I am learning JavaScript and Am enjoying it A lot. Am I not?';
let count =0;


// // method 1: using for...of loop
// for (let char of str){
//     if (char === 'a'){
//         count++;
//     }
// }
//   console.log(count);

// // method 2: using split() method
// // Upper 'A' counting added
// let counts = str.split('a').length - 1;
// let countsUpper = str.split('A').length - 1;
// counts = counts + countsUpper;
// console.log(countsUpper);
// console.log('Total occurrences of "a" and "A":', counts);


// Vowel checking
let vowels = 'The quick brown fox jumps over the lazy dog';
const vowelList = ['a', 'e', 'i', 'o', 'u'];

const hasAllVowel = vowelList.every(vowel => vowels.toLowerCase().includes(vowel));
console.log(hasAllVowel);



// Replace X with x and Y with y
let text = 'Xylophone and Yoyo are fun toys. X marks the spot. Y is for Yellow.';
text = text.replace(/X/g, 'x').replace(/Y/g, 'y');
console.log(text);
