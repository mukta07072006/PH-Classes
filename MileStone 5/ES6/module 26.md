template string ``



Arrow function =>{
    const add = (a,b) => a+b;
}


spread operator: (...name);
const a = [2,4];
const b = [...a];
console.log(a, b) // output = [2,4] & [2,4];

destructuring
let [firstName, LastName] = ["Moshud Muktadir", "Al Hasnain"];
console.log(firstName);

dot & bracket
if simple we will use 
. expression
if key is complicated or mixed things we will use
[];

ex.
user={
    first-name: Muktadir;
    age:19
}

let age = user.age ? // Its work and fine
let age = user["age"] ? // Its work and fine
let name = user.first-name // throw error
let name = user["first-name"] // it will works 