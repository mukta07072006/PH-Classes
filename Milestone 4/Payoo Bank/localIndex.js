document.getElementById('submit').addEventListener('click', function(event) {
    event.preventDefault();
    const title = document.getElementById('title').value;
    const slug = document.getElementById('slug').value;
    
    localStorage.setItem('title', title);
    localStorage.setItem('slug', slug);

    let message = JSON.parse(localStorage.getItem('message')) ?? [];

         message = {
        title: title,
        slug: slug 
    };

    localStorage.setItem('message', JSON.stringify(message));
    alert('Data saved to local storage!');

    const messagesDiv = document.getElementById('messages');
    const storedMessage = localStorage.getItem('message');
})