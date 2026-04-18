 function duplicateCheck(array){

    const unique = [];
    for (const items of array){
        if(unique.includes(items) === false){
            unique.push(items);
        }
    }

    return unique;
 }

 const usernames = ['abul', 'babul', 'kabul', 'makbul','abul', 'nabil', 'babul'];
 const filteredUsername = duplicateCheck(usernames);
 console.log(filteredUsername);