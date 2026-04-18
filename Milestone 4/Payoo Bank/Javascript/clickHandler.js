window.onload = function() {
    // --- 1. Restore the Balance ---
    const savedBalance = localStorage.getItem("Account Balance");
    if (savedBalance !== null) {
        document.getElementById('balance').innerText = savedBalance;
    }

    // --- 2. Restore the Transaction History ---
    const rawData = localStorage.getItem("Transaction");
    const transactionSection = document.getElementById('transaction');

    if (rawData && transactionSection) {
        const history = JSON.parse(rawData);
        
        // Loop through the list and draw each one
        history.forEach(item => {
            const div = document.createElement('div');
            
            // Set different colors for Add (+) vs Cashout (-)
            const amountColor = item.type === "Add Money" ? "text-teal-700" : "text-red-600";
            const symbol = item.type === "Add Money" ? "+" : "-";

            div.innerHTML = `
                <div class="p-4 bg-white border border-gray-200 rounded-lg mb-2 shadow-sm">
                    <div> <img src="assets/opt-1.png" class="max-w-6" alt=""></div>
                    <div class="flex justify-between items-center">
                        <div>
                            <h2 class="font-bold text-black">${item.type}</h2>
                            <p class="text-xs text-gray-500">${item.date}</p>
                        </div>
                        <div class="text-right">
                            <h2 class="font-bold ${amountColor}">${symbol}$${item.amount}</h2>
                            <p class="text-xs text-gray-400">${item.bank || 'N/A'}</p>
                        </div>
                    </div>
                </div>`;
            
            // This adds the old transactions back to the screen
            transactionSection.appendChild(div);
        });
    }
};


function clickEvent(id){
   document.getElementById('trasnferFrom').classList.add('hidden');
    document.getElementById('addmoneyForm').classList.add('hidden');
    document.getElementById('cashoutForm').classList.add('hidden');
    document.getElementById('transaction').classList.add('hidden')
document.getElementById('getBonusForm').classList.add('hidden');
    const targetForm = document.getElementById(id);
    if (targetForm) {
        targetForm.classList.remove('hidden');
    }
}



// function processTransaction (type , amount , account , bank = "N/A"){
//     const currentBalanceElement = document.getElementById('balance');
//     const currentBalance = parseFloat(currentBalanceElement.innerText);
//     const newAmount = parseFloat(amount);
//     let newBalance;

//     if (type === "Add Money"){
//         newBalance = currentBalance + newAmount;
//     }
//     else {
//         if  (newAmount > currentBalance){
//         alert('Insufficient Balance');
//         return false;

//     }

//     newBalance = currentBalance - newAmount;
// }
// currentBalanceElement.innerText = newBalance;
// localStorage.setItem("Account Balance" , newBalance);

// const historyData = localStorage.getItem("Transaction");
// let history = [];
// if (historyData){
//     history = JSON.parse(historyData);
//     if (!Array.isArray(history)){
//         history =[];
//     }
// }

// const newEntry = {
//     type: type,
//     amount: newAmount,
//     acc: account,
//     bank: bank,
//     date: new Date().toLocaleDateString()
// };

// history.push(newEntry);
// localStorage.setItem("Transaction", JSON.stringify(history));
// return true;
// }

