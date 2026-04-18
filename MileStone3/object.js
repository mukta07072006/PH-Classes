const Muktadir = {
    name: "Moshud Muktadir",
    age: 18,
    hobbies: ['coding', 'reading', 'traveling'],
    address: {
        street: 'kohinoor mansion',
        city: 'Chittagong',
        country: 'Bangladesh'
    },
    isStudent: true
   
}


 if (Muktadir.age >= 18 && Muktadir.isStudent === true){
        console.log("Information Mathches. You are allowed.");
    }

 else if (Muktadir.age < 18){
    console.log("Your Age:", Muktadir.age)
    console.log("You are underaged. You are not allowed.");
 }   

 else if (Muktadir.isStudent === false){
    console.log("You are a Student:", Muktadir.isStudent)
    console.log("You are not a student. You are not allowed.");
 }   