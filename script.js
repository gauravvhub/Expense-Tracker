const balance = document.getElementById('balance');
const income = document.getElementById('income');
const expense = document.getElementById('expense');
const list = document.getElementById('list');
const form = document.getElementById('form');
const text = document.getElementById('text');
const amount = document.getElementById('amount');

let transactions = [];

// Add transaction
function addTransaction(e) {
    e.preventDefault();

    const transaction = {
        id: Date.now(),
        text: text.value,
        amount: +amount.value
    };

    transactions.push(transaction);
    updateUI();

    text.value = '';
    amount.value = '';
}

// Update UI
function updateUI() {
    list.innerHTML = '';

    let total = 0;
    let inc = 0;
    let exp = 0;

    transactions.forEach(t => {
        const li = document.createElement('li');

        li.classList.add(t.amount > 0 ? 'plus' : 'minus');

        li.innerHTML = `
      ${t.text} 
      <span>₹${t.amount}</span>
      <button onclick="removeTransaction(${t.id})">x</button>
    `;

        list.appendChild(li);

        total += t.amount;
        if (t.amount > 0) inc += t.amount;
        else exp += t.amount;
    });

    balance.innerText = total;
    income.innerText = inc;
    expense.innerText = Math.abs(exp);
}

// Remove transaction
function removeTransaction(id) {
    transactions = transactions.filter(t => t.id !== id);
    updateUI();
}

// Event listener
form.addEventListener('submit', addTransaction);