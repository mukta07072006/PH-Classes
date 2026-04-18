let age = 50;
let busFare = 800;
const isStudent = false;

if (age < 10 ){
    console.log("Bus fare is free for children under 10 years old.");
}
else if (isStudent){
    busFare = busFare / 2;
    console.log("You got 50% discount: Bus Fare", busFare);
}
else if (age >= 60){
    busFare = busFare * 85 / 100;
    console.log("You got 15% discount: Bus Fare", busFare);
}
else {
    console.log("Bus fare is:", busFare);
}
