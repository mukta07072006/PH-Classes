// // const colors = {
// //     red: '#FF0000',
// //     green: '#00FF00',
// //     blue: '#0000FF',
// //     yellow: '#FFFF00',
// //     black: '#000000',
// //     "Golden Red" : '#FF4500'
// // }

// // console.log(colors['Golden Red']);

// // const car = {
// //     make: "Toyota",
// //     model: "Corolla",
// //     year: 2020
// // };

// // car['Passenger Capacity'] = 5;

// // console.log(car);


// const student = {
//     name: "Hamim Sakep",
//     id: 5421,
//     physics: {
//         subject: "HSC Physics",
//         author: "Shahjahan Tapan",
//         marks: 30
//     }
// };



// console.log(student.physics.marks);



// let student = {
//     name: 'muktadir',
//     age: 19,
//     height: 5.5,
//     hobby: 'reading books'
// }

// const count = Object.keys(student).length;
// console.log(count);


let myObject ={
    name: 'John Doe',
    age: 25,
    city: 'Example City',
    isStudent: true
}

for (let key in myObject){
    console.log('key:', key, '|', 'Type:', typeof myObject[key]);
}