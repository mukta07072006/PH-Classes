const fruits = ['apple', 'banana', 'cherry'];

if (fruits.length === 0){
    console.log('No fruits available.');
}
else{
    for (const fruit of fruits){
        console.log('Available fruit:');
        console.log(fruit);
    }

    console.log('All fruits have been listed.');
}