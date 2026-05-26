const API_URL = "http://localhost:3000";

// Form
const expenseForm = document.getElementById("expense-form");

// Expense Table
const expenseList = document.getElementById("expense-list");

// Summary
const summaryDiv = document.getElementById("summary");

// Filters
const filterBtn = document.getElementById("filter-btn");
let editId = null;

// ======================
// FETCH ALL EXPENSES
// ======================

async function fetchExpenses(url = `${API_URL}/expenses`) {

    const response = await fetch(url);

    const expenses = await response.json();

    expenseList.innerHTML = "";

    expenses.forEach(expense => {

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${expense.title}</td>
            <td>₹${expense.amount}</td>
            <td>${expense.category}</td>
            <td>${expense.date}</td>
            <td>${expense.note || ""}</td>

            <td>
                <button onclick="editExpense(${expense.id})">
                    Edit
                </button>

                <button onclick="deleteExpense(${expense.id})">
                    Delete
                </button>
            </td>
        `;

        expenseList.appendChild(row);
    });
}


// ======================
// ADD EXPENSE
// ======================

expenseForm.addEventListener("submit", async (e) => {

    e.preventDefault();

    const expense = {

        title: document.getElementById("title").value,

        amount: document.getElementById("amount").value,

        category: document.getElementById("category").value,

        date: document.getElementById("date").value,

        note: document.getElementById("note").value
    };

    let url = `${API_URL}/expenses`;

let method = "POST";

if (editId) {
    url = `${API_URL}/expenses/${editId}`;
    method = "PUT";
}

await fetch(url, {

    method: method,

    headers: {
        "Content-Type": "application/json"
    },

    body: JSON.stringify(expense)
});

    expenseForm.reset();
    document.getElementById("date").value =
        new Date().toISOString().split("T")[0];
    editId = null;

    fetchExpenses();

    fetchSummary();
});


// ======================
// DELETE EXPENSE
// ======================

async function deleteExpense(id) {

    await fetch(`${API_URL}/expenses/${id}`, {

        method: "DELETE"
    });

    fetchExpenses();

    fetchSummary();
}
// ======================
// EDIT EXPENSE
// ======================
async function editExpense(id) {

    const response = await fetch(`${API_URL}/expenses`);

    const expenses = await response.json();

    const expense = expenses.find(item => item.id == id);

    document.getElementById("title").value = expense.title;

    document.getElementById("amount").value = expense.amount;

    document.getElementById("category").value = expense.category;

    document.getElementById("date").value = expense.date;

    document.getElementById("note").value = expense.note;

    editId = id;
     // Scroll to form
     window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


// ======================
// FETCH SUMMARY
// ======================

async function fetchSummary() {

    const response = await fetch(`${API_URL}/summary`);

    const data = await response.json();

    let html = `
        <h3>Total Spent This Month: ₹${data.totalSpent}</h3>
    `;

    data.categoryBreakdown.forEach(item => {

        html += `
            <div class="summary-card">
                <strong>${item.category}</strong>
                <span>₹${item.total}</span>
            </div>
        `;
    });

    summaryDiv.innerHTML = html;
}


// ======================
// FILTERS
// ======================

filterBtn.addEventListener("click", () => {

    const title = document.getElementById("search-title").value;

    const category = document.getElementById("filter-category").value;

    const from = document.getElementById("from-date").value;

    const to = document.getElementById("to-date").value;

    let url = `${API_URL}/expenses?`;

    if (title) {
        url += `title=${title}&`;
    }

    if (category) {
        url += `category=${category}&`;
    }

    if (from) {
        url += `from=${from}&`;
    }

    if (to) {
        url += `to=${to}&`;
    }

    fetchExpenses(url);
});


// ======================
// INITIAL LOAD
// ======================

fetchExpenses();

fetchSummary();
document.getElementById("date").value =
    new Date().toISOString().split("T")[0];