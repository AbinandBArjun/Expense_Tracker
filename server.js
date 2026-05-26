const express = require("express");
const sqlite3 = require("sqlite3").verbose();
const cors = require("cors");

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static("public"));

// Connect SQLite Database
const db = new sqlite3.Database("./database.db", (err) => {
    if (err) {
        console.log("Database connection error:", err.message);
    } else {
        console.log("Connected to SQLite database");
    }
});

// Create Expenses Table
db.run(`
CREATE TABLE IF NOT EXISTS expenses (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    amount REAL NOT NULL,
    category TEXT NOT NULL,
    date TEXT NOT NULL,
    note TEXT
)
`);

// Test Route
app.get("/", (req, res) => {
    res.send("Expense Tracker Backend Running");
});


app.post("/expenses", (req, res) => {

    const { title, amount, category, date, note } = req.body;

    // Validation
    if (!title || !amount || !category || !date) {
        return res.status(400).json({
            error: "Please provide all required fields"
        });
    }

    const sql = `
        INSERT INTO expenses (title, amount, category, date, note)
        VALUES (?, ?, ?, ?, ?)
    `;

    db.run(
        sql,
        [title, amount, category, date, note],
        function(err) {

            if (err) {
                return res.status(500).json({
                    error: err.message
                });
            }

            res.status(201).json({
                message: "Expense added successfully",
                id: this.lastID
            });
        }
    );
});


app.get("/expenses", (req, res) => {

    const { category, title, from, to } = req.query;

    let sql = `SELECT * FROM expenses WHERE 1=1`;
    let params = [];

    // Category Filter
    if (category) {
        sql += ` AND category = ?`;
        params.push(category);
    }

    // Title Search
    if (title) {
        sql += ` AND title LIKE ?`;
        params.push(`%${title}%`);
    }

    // From Date
    if (from) {
        sql += ` AND date >= ?`;
        params.push(from);
    }

    // To Date
    if (to) {
        sql += ` AND date <= ?`;
        params.push(to);
    }

    // Sort by Latest Date
    sql += ` ORDER BY date DESC`;

    db.all(sql, params, (err, rows) => {

        if (err) {
            return res.status(500).json({
                error: err.message
            });
        }

        res.json(rows);
    });
});

app.delete("/expenses/:id", (req, res) => {

    const id = req.params.id;

    const sql = `
        DELETE FROM expenses
        WHERE id = ?
    `;

    db.run(sql, [id], function(err) {

        if (err) {
            return res.status(500).json({
                error: err.message
            });
        }

        res.json({
            message: "Expense deleted successfully"
        });
    });
});


app.put("/expenses/:id", (req, res) => {

    const id = req.params.id;

    const { title, amount, category, date, note } = req.body;

    // Validation
    if (!title || !amount || !category || !date) {
        return res.status(400).json({
            error: "Please provide all required fields"
        });
    }

    const sql = `
        UPDATE expenses
        SET
            title = ?,
            amount = ?,
            category = ?,
            date = ?,
            note = ?
        WHERE id = ?
    `;

    db.run(
        sql,
        [title, amount, category, date, note, id],
        function(err) {

            if (err) {
                return res.status(500).json({
                    error: err.message
                });
            }

            res.json({
                message: "Expense updated successfully"
            });
        }
    );
});

app.get("/summary", (req, res) => {

    // Total Monthly Spending Query
    const totalSql = `
        SELECT SUM(amount) AS total
        FROM expenses
        WHERE strftime('%Y-%m', date) = strftime('%Y-%m', 'now')
    `;

    // Category Breakdown Query
    const categorySql = `
        SELECT category, SUM(amount) AS total
        FROM expenses
        WHERE strftime('%Y-%m', date) = strftime('%Y-%m', 'now')
        GROUP BY category
    `;

    db.get(totalSql, [], (err, totalResult) => {

        if (err) {
            return res.status(500).json({
                error: err.message
            });
        }

        db.all(categorySql, [], (err, categoryResult) => {

            if (err) {
                return res.status(500).json({
                    error: err.message
                });
            }

            res.json({
                totalSpent: totalResult.total || 0,
                categoryBreakdown: categoryResult
            });
        });
    });
});


// Start Server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});