const synonyms = (arr) =>{
    const createElement = arr.map(element =>
        `<span class"btn btn-primary btn-soft">${element}</span>`
    )
   
    console.log(createElement.join(" "));
}

synonyms(["test","test"]);