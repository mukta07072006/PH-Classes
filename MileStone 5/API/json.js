// const loadData = () => {
//     fetch('https://jsonplaceholder.typicode.com/todos/1')
// .then((data) => (data.json())).then((result) => console.log((result)));
// }


const loadPost = () =>{
    const url = "https://jsonplaceholder.typicode.com/posts"
    fetch(url).then (data=>data.json()).then(posts=>showData(posts))
    alert("cliked")
}

const showData = (posts) =>{
    console.log(posts);
    const parent = document.getElementById("postBox");
    posts.forEach((post)=>{
       const newDiv = document.createElement('div');
        newDiv.innerHTML = `
        <div class="" style="background-color: aquamarine; border-radius: 20px; padding: 20px margin-top= 20px;">
        <h3>${post.title}</h3>
        <p>${post.body}y</p>
        </div>
        `
        parent.appendChild(newDiv);
    })
}