document.getElementById('btn-login').addEventListener('click' , function(event){
    event.preventDefault();
    const numInput = document.getElementById('num-input').value;
    const pinInput = document.getElementById('pin-input').value;
    
    if(numInput == '01877538505' && pinInput == '1234'){
        alert('Login Success')
        window.location.href = "home.html"
    }
    else{
        alert('Wrong Credentials')
    }

})


