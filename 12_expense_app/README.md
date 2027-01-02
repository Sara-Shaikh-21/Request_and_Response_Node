# Expense Tracker (Own Backend)

Replaces crudcrud with an Express + Sequelize + MySQL backend. Expenses are stored in the `Expenses` table and loaded from the server on every page refresh.

## Setup

1. Create the database using `create_database.sql` (`CREATE DATABASE IF NOT EXISTS expense_app_db;`).
2. Copy `.env.example` to `.env` and set your MySQL credentials.
3. `npm install`
4. `npm start` and open `http://localhost:3000`.

## API

- `GET /expenses` — list all expenses
- `GET /expenses/:id` — get one expense
- `POST /expenses` — `{ "description": "Lunch", "category": "Food", "amount": 250, "date": "2027-01-02" }`
- `PUT /expenses/:id` — update an expense (bonus edit feature)
- `DELETE /expenses/:id` — delete an expense

## Pure and static functions

`ExpenseController.parseId` and `ExpenseController.validatePayload` are static, pure helpers: they depend only on their input, return a normalized result or throw `AppError`, and never read or mutate database state. Pure functions are easy to test and reuse; static methods on a controller class group related helpers without creating an instance. Static async handlers (`getExpenses`, `createExpense`, etc.) are not pure because they perform I/O, but keeping validation pure makes the side-effecting part thin and predictable.
