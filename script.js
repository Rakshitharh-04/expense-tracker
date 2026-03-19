let transactions = JSON.parse(localStorage.getItem("transactions")) || [];
let darkMode = localStorage.getItem("darkMode") === "true";

const balance = document.getElementById("balance");
const income = document.getElementById("income");
const expense = document.getElementById("expense");
const list = document.getElementById("list");

let chart;

// Load on start
window.onload = function () {
  transactions.forEach(addToDOM);
  updateValues();

  if (darkMode) {
    document.body.classList.add("dark");
  }

  drawChart();
};

// Dark mode
function toggleDarkMode() {
  document.body.classList.toggle("dark");
  localStorage.setItem("darkMode", document.body.classList.contains("dark"));
}

// Add transaction
function addTransaction() {
  let text = document.getElementById("text").value.trim();
  let amount = +document.getElementById("amount").value;

  if (text === "" || amount === 0) {
    alert("Enter valid data");
    return;
  }

  let transaction = {
    id: Date.now(),
    text,
    amount
  };

  transactions.push(transaction);
  addToDOM(transaction);
  updateValues();
  saveData();
  drawChart();

  document.getElementById("text").value = "";
  document.getElementById("amount").value = "";
}

// Add to UI
function addToDOM(transaction) {
  let li = document.createElement("li");

  li.classList.add(transaction.amount > 0 ? "plus" : "minus");

  li.innerHTML = `
    ${transaction.text}
    <span>₹${transaction.amount}</span>
    <button class="delete-btn" onclick="removeTransaction(${transaction.id})">x</button>
  `;

  list.appendChild(li);
}

// Remove
function removeTransaction(id) {
  transactions = transactions.filter(t => t.id !== id);

  list.innerHTML = "";
  transactions.forEach(addToDOM);

  updateValues();
  saveData();
  drawChart();
}

// Update values
function updateValues() {
  let amounts = transactions.map(t => t.amount);

  let total = amounts.reduce((a, b) => a + b, 0).toFixed(2);
  let inc = amounts.filter(a => a > 0).reduce((a, b) => a + b, 0).toFixed(2);
  let exp = amounts.filter(a => a < 0).reduce((a, b) => a + b, 0).toFixed(2);

  balance.innerText = `₹${total}`;
  income.innerText = inc;
  expense.innerText = Math.abs(exp);
}

// Save
function saveData() {
  localStorage.setItem("transactions", JSON.stringify(transactions));
}

// Chart
function drawChart() {
  let amounts = transactions.map(t => t.amount);
  let inc = amounts.filter(a => a > 0).reduce((a, b) => a + b, 0);
  let exp = Math.abs(amounts.filter(a => a < 0).reduce((a, b) => a + b, 0));

  let ctx = document.getElementById("chart");

  if (chart) chart.destroy();

  chart = new Chart(ctx, {
    type: "doughnut",
    data: {
      labels: ["Income", "Expense"],
      datasets: [{
        data: [inc, exp],
        backgroundColor: ["green", "red"]
      }]
    }
  });
}