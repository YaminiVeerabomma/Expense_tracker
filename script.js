let transactions = JSON.parse(localStorage.getItem("transactions")) || [];
let editId = null;

const form = document.getElementById("transactionForm");
const history = document.getElementById("history");
const totalIncome = document.getElementById("totalIncome");
const totalExpense = document.getElementById("totalExpense");
const balance = document.getElementById("balance");

let chart;

form.addEventListener("submit", function (e) {
    e.preventDefault();

    const data = {
        id: editId ?? Date.now(),
        date: date.value,
        subject: subject.value,
        category: category.value,
        amount: Number(amount.value),
        type: type.value
    };

    if (editId) {
        transactions = transactions.map(t => t.id === editId ? data : t);
        editId = null;
    } else {
        transactions.push(data);
    }

    localStorage.setItem("transactions", JSON.stringify(transactions));
    form.reset();
    render();
});

function render() {
    history.innerHTML = "";
    let income = 0, expense = 0;
    let categoryData = {};

    transactions.forEach(t => {
        if (t.type === "income") income += t.amount;
        else expense += t.amount;

        categoryData[t.category] = (categoryData[t.category] || 0) + t.amount;

        history.innerHTML += `
            <tr>
                <td>${t.date}</td>
                <td>${t.subject}</td>
                <td>${t.category}</td>
                <td>${t.type === "income" ? "+" : "-"}₹${t.amount}</td>
                <td><button class="edit-btn" onclick="editTransaction(${t.id})">Edit</button></td>
            </tr>
        `;
    });

    totalIncome.innerText = "₹" + income;
    totalExpense.innerText = "₹" + expense;
    balance.innerText = "₹" + (income - expense);

    drawChart(categoryData);
}

function editTransaction(id) {
    const t = transactions.find(x => x.id === id);
    date.value = t.date;
    subject.value = t.subject;
    category.value = t.category;
    amount.value = t.amount;
    type.value = t.type;
    editId = id;
}

function drawChart(data) {
    const ctx = document.getElementById("expenseChart").getContext("2d");
    if (chart) chart.destroy();

    chart = new Chart(ctx, {
        type: 'pie',
        data: {
            labels: Object.keys(data),
            datasets: [{
                data: Object.values(data),
                backgroundColor: [
                    '#ff6384', '#36a2eb', '#ffcd56', '#4bc0c0', '#9966ff'
                ]
            }]
        }
    });
}

render();
