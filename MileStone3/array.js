const num = [1,2,3,4,5];
const age = 12;

if (age >= 18){
    num.push(6);
    num.unshift(18);
    console.log("You are allowed");
    console.log(num);
}
else{
    num.pop();
    num.shift();
    console.log("Not allowed");
    console.log(num);
}