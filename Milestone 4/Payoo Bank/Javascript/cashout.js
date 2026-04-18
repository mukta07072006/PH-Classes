document.getElementById('btn-cashout').addEventListener('click', function(event){
    event.preventDefault()
    const agentNumber = document.getElementById('num-input').value;
    const currentMoney= document.getElementById('balance');
    const money = currentMoney.innerText;
    const cashoutAmount= document.getElementById('amount-input').value;
    const pin = document.getElementById('pin-input').value;
    let availableBalance = Number(money) - Number(cashoutAmount);
    console.log(availableBalance);

    if (Number(agentNumber)< 11 ){
        alert('Agent Number Not Found');
        return;
    }


    if (cashoutAmount < 0 || Number(cashoutAmount) > money ){
        alert('Invalid Input');
        return;
    }

    if (pin == 1234){
        alert('Cashout Success');
        currentMoney.innerText = availableBalance;
        const success = processTransaction("Cashout", cashoutAmount, agentNumber);
        return;
    }
    else {
        alert('Incorrect Pin')
        return;
    }



})