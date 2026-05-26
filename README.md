<<<<<<< HEAD
# Expense Tracker

A simple full-stack expense tracker web application built using Node.js, Express, SQLite, and Vanilla JavaScript.

The application allows users to:
- Add expenses
- View all expenses
- Edit expenses
- Delete expenses
- Filter expenses
- View monthly summaries

---

# Tech Stack

## Backend
- Node.js
- Express.js

## Frontend
- HTML
- CSS
- Vanilla JavaScript

## Database
- SQLite

---

# Why These Stack Choices?

## Node.js + Express
Chosen because:
- lightweight and fast to develop
- simple REST API creation
- good for small full-stack projects

Tradeoff:
- not strongly typed
- structure can become messy in larger applications without architecture patterns

---

## SQLite
Chosen because:
- zero configuration
- local file-based database
- ideal for small projects
- no separate DB server needed

Tradeoff:
- not ideal for highly concurrent large-scale production systems

---

## Vanilla JavaScript
Chosen because:
- minimal setup
- no frontend build tools required
- faster implementation for small applications

Tradeoff:
- state management becomes harder in larger applications compared to React/Vue

---

# Features Implemented

# Expense Management Features

## Add Expense
Users can create a new expense with:
- title
- amount
- category
- date
- optional note

---

## View Expenses
All expenses are displayed:
- in a table format
- sorted by latest date first
- showing all fields

---

## Edit Expense
Users can:
- click the Edit button
- auto-fill the form with existing expense data
- modify fields
- this functions does auto scroll, move to the top where the add expense mode is and can be used to update the expense without creating a duplicate entry

This functionality is implemented using:
- frontend form state handling
- PUT API endpoint
- SQLite update queries

---

## Delete Expense
Users can remove expenses permanently using the Delete button.

## Expense Fields
Each expense contains:
- title
- amount
- category
- date
- note

---

## Filtering
Users can filter expenses by:
- category
- date range
- title search (partial text match)

---

## Monthly Summary
Displays:
- total spending for current month
- category-wise spending breakdown

---

# Features Skipped

## Authentication
Not implemented because:
- not required for the assignment
- would increase project scope significantly

---

## Charts / Visual Analytics
Not implemented to keep the application lightweight and focused on core functionality.

---

## Deployment
Application is designed to run locally only, as deployment was not required.

---

# Known Rough Edges

- UI is intentionally simple and not heavily styled
- No pagination for large expense lists
- No advanced form validation beyond basic checks
- SQLite database is local only
- No user authentication/session management

---

# Project Structure

```txt
Expense_tracker/
│
├── public/
│   ├── index.html
│   ├── style.css
│   └── app.js
│
├── database.db
├── server.js
├── package.json
└── node_modules/
```

---

# Installation & Running Instructions

## 1. Clone or Download Project

Place project folder locally.

---

## 2. Open Terminal

Navigate into project folder:

```bash
cd Expense_tracker
```

---

## 3. Install Dependencies

```bash
npm install
```

---

## 4. Start Server

```bash
node server.js
```

---

## 5. Open Browser

Visit:

```txt
http://localhost:3000
```

---

# API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /expenses | Get all expenses |
| POST | /expenses | Add expense |
| PUT | /expenses/:id | Update expense |
| DELETE | /expenses/:id | Delete expense |
| GET | /summary | Monthly summary |

---

# Future Improvements

Possible enhancements:
- authentication
- charts and analytics
- dark mode
- export to CSV
- better UI/UX
- responsive mobile design
- pagination
- category customization

---

# Author

Abinand B Arjun
=======
# Expense_Tracker
Expense Tracker to add, edit, view, filtering and analyzing the summary 
>>>>>>> d77543777d74d36c4a9e176c84f63df5e24b5832
