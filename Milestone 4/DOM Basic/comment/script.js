
document.getElementById('btn-submit').addEventListener('click' , function(){
    const comment = document.getElementById('input');
    const newComment = comment.value;

    const commentContainer = document.getElementById('comment-bg');
    const assignComment = document.createElement('p');
    assignComment.classList.add('comment-text');
    assignComment.innerText = newComment;
    // console.log(assignComment);
    commentContainer.appendChild(assignComment);

    comment.value= '';
    
})

// delete paragraph
document.getElementById('delete').addEventListener('keyup',function(){
    const inputText = document.getElementById('delete');
    const writtenText = inputText.value;
    const btn = document.getElementById('btn-delete')
    if (writtenText === 'delete'){
        btn.removeAttribute('disabled');
    }
    else {
        console.log('written something other')
        btn.setAttribute('disabled', true)
    }
})

document.getElementById('btn-delete').addEventListener('click', function(){
    const paragraph = document.getElementById('text');
    paragraph.style.display ='none';

})