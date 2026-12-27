const balance = document.getElementById('balance');
const income = document.getElementById('income');
const expense = document.getElementById('expense');
const list = document.getElementById('list');
const form = document.getElementById('form');
const text = document.getElementById('text');
const amount = document.getElementById('amount');

let transactions = JSON.parse(localStorage.getItem('transactions')) || [];

function addTransaction(e) {
  e.preventDefault();
  const transaction = {
    id: Date.now(),
    text: text.value,
    amount: +amount.value
  };
  transactions.push(transaction);
  update();
  text.value = '';
  amount.value = '';
}

function removeTransaction(id) {
  transactions = transactions.filter(t => t.id !== id);
  update();
}

function update() {
  list.innerHTML = '';
  transactions.forEach(t => {
    const li = document.createElement('li');
    li.className = t.amount > 0 ? 'plus' : 'minus';
    li.innerHTML = `${t.text} <span>Rs.${t.amount}</span> <button class="delete" onclick="removeTransaction(${t.id})">x</button>`;
    list.appendChild(li);
  });
  const amounts = transactions.map(t => t.amount);
  const total = amounts.reduce((a, b) => a + b, 0);
  const inc = amounts.filter(a => a > 0).reduce((a, b) => a + b, 0);
  const exp = amounts.filter(a => a < 0).reduce((a, b) => a + b, 0);
  balance.innerText = 'Rs.' + total;
  income.innerText = 'Rs.' + inc;
  expense.innerText = 'Rs.' + Math.abs(exp);
  localStorage.setItem('transactions', JSON.stringify(transactions));
}

form.addEventListener('submit', addTransaction);
update();
