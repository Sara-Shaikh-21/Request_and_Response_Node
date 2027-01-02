const asyncHandler = require('../utils/asyncHandler');
const AppError = require('../utils/AppError');
const Expense = require('../models/expense');

class ExpenseController {
  static parseId(value) {
    const id = Number(value);
    if (!Number.isInteger(id) || id <= 0) {
      throw new AppError('id must be a positive integer', 400);
    }
    return id;
  }

  static validatePayload(body) {
    const description = typeof body.description === 'string' ? body.description.trim() : '';
    const category = typeof body.category === 'string' ? body.category.trim() : '';
    const amount = Number(body.amount);
    const date = typeof body.date === 'string' ? body.date.trim() : '';

    if (!description) {
      throw new AppError('description must be a non-empty string', 400);
    }
    if (!category) {
      throw new AppError('category must be a non-empty string', 400);
    }
    if (!Number.isFinite(amount) || amount <= 0) {
      throw new AppError('amount must be a positive number', 400);
    }
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || Number.isNaN(Date.parse(date))) {
      throw new AppError('date must be in YYYY-MM-DD format', 400);
    }

    return { description, category, amount: amount.toFixed(2), date };
  }

  static async getExpenses(req, res) {
    const expenses = await Expense.findAll({ order: [['id', 'DESC']] });
    res.json(expenses);
  }

  static async getExpenseById(req, res) {
    const id = ExpenseController.parseId(req.params.id);
    const expense = await Expense.findByPk(id);
    if (!expense) {
      throw new AppError('Expense not found', 404);
    }
    res.json(expense);
  }

  static async createExpense(req, res) {
    const payload = ExpenseController.validatePayload(req.body);
    const expense = await Expense.create(payload);
    res.status(201).json(expense);
  }

  static async updateExpense(req, res) {
    const id = ExpenseController.parseId(req.params.id);
    const payload = ExpenseController.validatePayload(req.body);
    const expense = await Expense.findByPk(id);
    if (!expense) {
      throw new AppError('Expense not found', 404);
    }
    await expense.update(payload);
    res.json(expense);
  }

  static async deleteExpense(req, res) {
    const id = ExpenseController.parseId(req.params.id);
    const expense = await Expense.findByPk(id);
    if (!expense) {
      throw new AppError('Expense not found', 404);
    }
    await expense.destroy();
    res.json({ message: 'Expense deleted', id });
  }
}

module.exports = {
  getExpenses: asyncHandler(ExpenseController.getExpenses),
  getExpenseById: asyncHandler(ExpenseController.getExpenseById),
  createExpense: asyncHandler(ExpenseController.createExpense),
  updateExpense: asyncHandler(ExpenseController.updateExpense),
  deleteExpense: asyncHandler(ExpenseController.deleteExpense),
  parseId: ExpenseController.parseId,
  validatePayload: ExpenseController.validatePayload,
};
