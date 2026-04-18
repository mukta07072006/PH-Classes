const getItems = () => {
    const url = "https://jsonplaceholder.typicode.com/todos"
    fetch(url)
    .then(items=>items.json())
    .then(finalItems=>showItems(finalItems))
}
const showItems = (items) => {

    const parentDiv = document.getElementById("parent");
    parentDiv.innerHTML= "";
    items.forEach(item =>{
        const newDiv = document.createElement("div");
        newDiv.innerHTML=`
        <div class="rounded-lg bg-white border-1 mt-2 flex justify-between gap-6 px-5 py-4">
            <div class="flex gap-4">
            <p>${item.completed === true 
                ? `<i class="fa-solid fa-circle text-green-400"></i>` 
                : `<i class="fa-regular fa-circle text-red-600"></i>` }</p> 
            <p>${item.title}</p></div>
            <button class="btn">${item.completed === true ? "Completed" : "Mark as Done" }</button>
        </div>
        
        `
        parentDiv.appendChild(newDiv)
    })
}