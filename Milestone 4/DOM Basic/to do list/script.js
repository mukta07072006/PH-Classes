let divFinal = '';
const mainDiv = document.getElementById('taskList')
const count = document.getElementById('pendingCount');
console.log(count);

const btn = document.getElementById('addTaskBtn').addEventListener('click', function(){
    const taskInput = document.getElementById('taskInput');
    const inputText = taskInput.value;
    const priorityinput= document.getElementById('prioritySelect');
    const priority = priorityinput.value;
    // console.log(priority);
    const btnCom = document.createElement('button');
    btnCom.innerText = 'Done';
    btnCom.classList.add('btn-done')
    const div = document.createElement('div');
    div.classList.add('task-card');
    div.innerText= inputText;
    div.appendChild(btnCom);

    if (priority === 'high'){
        div.classList.add('priority-high')
    }
    else if (priority === 'medium'){
        div.classList.add('priority-medium')
    }
    else if (priority === 'low'){
        div.classList.add('priority-low')
    }
    

    
    divFinal = div;
    mainDiv.appendChild(divFinal);
})

let counts=0;
const btnv2 = document.querySelectorAll('#addTaskBtn')

btnv2.forEach(button => {
    button.addEventListener('click', function(){
        counts= counts +1;
        count.innerText = counts;
    })
});



mainDiv.addEventListener('click', function(e){
    if (e.target.classList.contains('btn-done')){
        const taskcard = e.target.closest('div');
        const conDiv = document.getElementById('completedList');
        conDiv.appendChild(taskcard);
        counts = counts-1;
        count.innerText=counts;
    }
})

const dltBtn = document.getElementById('clearCompleted');
dltBtn.addEventListener('click', function(){
    const conDiv = document.getElementById('completedList');
    conDiv.innerHTML='';
})