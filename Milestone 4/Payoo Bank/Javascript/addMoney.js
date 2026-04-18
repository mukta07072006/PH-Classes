document.getElementById('btn-add').addEventListener('click', function(){
    const agentNumber = document.getElementById('add-num-input').value;
    const currentMoney= document.getElementById('balance');
    const money = currentMoney.innerText;
    const addAmount= document.getElementById('add-amount-input').value;
    const pin = document.getElementById('add-pin-input').value;
    const bank = document.getElementById('bank').value;
    // console.log(bank, agentNumber, money, addAmount);

    if (bank == "Select Bank"){
        alert('Please select a Bank')
    }
    if (agentNumber.length !== 11){
        alert('Please check the agent number');
        return;
    }
    if (addAmount < 0){
        alert('Amount Invalid')
    }
    if (pin == 1234){
        let newBalance = Number(money) + Number(addAmount);
        console.log(newBalance);
        currentMoney.innerText = newBalance;
        const success = processTransaction("Add Money", addAmount, agentNumber,bank);
        alert('Money Added Successfully')
    }

    // const transactionSection = document.getElementById('transaction');
    // const transactions = document.createElement('div');
    // console.log(transactionSection, transactions);
    // transactions.innerHTML = `<div class="p-5 bg-base-100 rounded-lg">
    //        <div class="flex justify-between">
    //          <h2 class="text-2xl font-medium text-black rounded-md">Add Money</h2>
    //          <h2 class="text-2xl font-bold text-teal-800 rounded-md">${addAmount}</h2>
    //        </div>
    //        <div class="flex justify-between">
    //          <h2 class="text-md font-medium text-gray-700 rounded-md">${agentNumber}</h2>
    //          <h2 class="text-md font-bold text-gray-700 rounded-md">${new Date().toLocaleString()}</h2>
    //        </div>
    //        <h2 class="text-md font-medium text-green-500 rounded-md">${bank}</h2>
    
    //     </div>`
    // transactionSection.appendChild(transactions);    
    // console.log(transactions);
})


// get bonus
document.getElementById('btn-get-bonus').addEventListener('click', function(){
    const couponCode = document.getElementById('coupon-code').value;
    if (couponCode === "PAYOO50"){
        const currentMoney= document.getElementById('balance');
        const money = currentMoney.innerText;
        const num = '01877538505';
        let newBalance = Number(money) + 50;
        console.log(newBalance);
        currentMoney.innerText = newBalance;
        console.log(currentMoney.innerText);
        const success = processTransaction("Get Bonus", 50, num, "N/A");
        alert('Bonus Added Successfully')
    }
    else {
        alert('Invalid Coupon Code');
    }
})