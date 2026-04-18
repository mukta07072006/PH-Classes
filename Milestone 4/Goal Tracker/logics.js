   const goalConatiner = document.getElementById('goal-container');
document.getElementById('btn-set').addEventListener('click', function(){
    const goalTitle = document.getElementById('goaltext').value;
    const goalCatagory = document.getElementById('goal').value;
 

    const goalDiv = document.createElement('div');
    goalDiv.innerHTML=` <div class=" bg-violet-100 rounded-lg  p-4 m-4 bg-contain bg-no-repeat bg-bottom-right">
            <div class="w-18 h-6 bg-violet-800 mb-3 rounded-full text-white text-center font-medium">${goalCatagory}</div>
            <p>${goalTitle}</p>
            <button class="btn btn-soft btn-primary btn-done mt-2 bg-base-100">Mark as done</button>
        </div>`
   goalConatiner.appendChild(goalDiv);     
})


const doneButton = document.querySelectorAll('#btn-done');
doneButton.forEach(button =>{
    button.addEventListener('click', function(){

    })
})

goalConatiner.addEventListener('click', function(e){
    if(e.target.classList.contains('btn-done')){
        const goalCard = e.target.closest('div');
        const comList = document.getElementById('finish-container');
        comList.appendChild(goalCard);
        }
})