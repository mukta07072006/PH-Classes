document.getElementById('btn-send-now').addEventListener('click', function(event){
    event.preventDefault()
    // alert('cliked');
    const agentNumber = document.getElementById('trans-num-input').value;
    const currentMoney= document.getElementById('balance');
    const money = currentMoney.innerText;
    const cashoutAmount= document.getElementById('trans-amount-input').value;
    const pin = document.getElementById('trans-pin-input').value;
    let availableBalance = Number(money) - Number(cashoutAmount);
    console.log(availableBalance);

    if (Number(agentNumber) < 11 && typeof(agentNumber) !== 'number' ){
        alert('Number not correct');
        return;
    }


    if (cashoutAmount < 0 || Number(cashoutAmount) > money ){
        alert('Invalid Amount');
        return;
    }

    if (pin == 1234){
        alert('SendMoney Success');
        currentMoney.innerText = availableBalance;
        const success = processTransaction("Send Money", cashoutAmount, agentNumber);
        return;
    }
    else {
        alert('Incorrect Pin')
        return;
    }



})