**primitive & non primitive**
primtive are like vowel
string,boolean,number are primitive 
on the other hand 
objects, array are non-primitive

**== and ===**
== only check values
=== checks values + data types

**hoisting**
hoisted things can be accessible before declaration meanwhile non hoisted things cant be.
function is hoisted 
let,const are not.

**Closure**
we all know return under a function stop executing but if we add function under a function and call the parent function it will stop execution after call but the child function will still continue execution. this is basically called closure.

**map**
instead of for of loop we can use map expression its quite easy.
ex. let numbers= [1,2,3,4,5]

// normal for of loop
let doubled=[]
for(num of numbers){
    doubled.push(num+2)
}

//map
const doubled = numbers.map(num => num*2)


**forEach vs map**

