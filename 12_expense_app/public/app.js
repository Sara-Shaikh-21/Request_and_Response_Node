const API_URL = '/expenses';

const form = document.getElementById('expense-form');
const list = document.getElementById('expense-list');
const message = document.getElementById('message');
const submitBtn = document.getElementById('submit-btn');
const cancelBtn = document.getElementById('cancel-btn');

let editingId = null;

function showMessage(text, isError = false) {
  message.textContent = text;
  message.className = isError ? 'error' : 'success';
}

function createElement(tag, text, className) {
  const el = document.createElement(tag);
  el.textContent = text;
  if (className) {
    el.className = className;
  }
  return el;
}

function formatAmount(amount) {
  return `Rs. ${Number(amount).toFixed(2)}`;
}

function setEditMode(expense) {
  editingId = expense ? expense.id : null;
  if (expense) {
    form.description.value = expense.description;
    form.category.value = expense.category;
    form.amount.value = expense.amount;
    form.date.value = expense.date;
    submitBtn.textContent = 'Update Expense';
    cancelBtn.classList.remove('hidden');
  } else {
    form.reset();
    submitBtn.textContent = 'Add Expense';
    cancelBtn.classList.add('hidden');
  }
}

function renderExpenses(expenses) {
  list.replaceChildren();

  if (expenses.length === 0) {
    list.append(createElement('li', 'No expenses added yet.', 'empty'));
    return;
  }

  for (const expense of expenses) {
    const card = createElement('li', '', 'expense-card');

    const info = createElement('div', '', 'expense-info');
    info.append(
      createElement('strong', expense.description),
      createElement('p', `Category: ${expense.category}`),
      createElement('p', `Amount: ${formatAmount(expense.amount)}`),
      createElement('p', `Date: ${expense.date}`)
    );

    const actions = createElement('div', '', 'actions');

    const editButton = createElement('button', 'Edit', 'edit-btn');
    editButton.type = 'button';
    editButton.addEventListener('click', () => setEditMode(expense));

    const deleteButton = createElement('button', 'Delete', 'delete-btn');
    deleteButton.type = 'button';
    deleteButton.addEventListener('click', () => deleteExpense(expense.id));

    actions.append(editButton, deleteButton);
    card.append(info, actions);
    list.append(card);
  }
}

async function request(url, options = {}) {
  const response = await fetch(url, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });
  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.message || 'Request failed');
  }
  return data;
}

async function loadExpenses() {
  try {
    const expenses = await request(API_URL);
    renderExpenses(expenses);
  } catch (err) {
    showMessage(err.message, true);
  }
}

async function saveExpense(payload) {
  if (editingId !== null) {
    await request(`${API_URL}/${editingId}`, {
      method: 'PUT',
      body: JSON.stringify(payload),
    });
    return 'Expense updated.';
  }
  await request(API_URL, {
    method: 'POST',
    body: JSON.stringify(payload),
  });
  return 'Expense added.';
}

async function deleteExpense(id) {
  try {
    await request(`${API_URL}/${id}`, { method: 'DELETE' });
    if (editingId === id) {
      setEditMode(null);
    }
    showMessage('Expense deleted.');
    await loadExpenses();
  } catch (err) {
    showMessage(err.message, true);
  }
}

form.addEventListener('submit', async (event) => {
  event.preventDefault();

  const payload = Object.fromEntries(
    Object.entries(Object.fromEntries(new FormData(form).entries()))
      .map(([key, value]) => [key, String(value).trim()])
  );

  try {
    const text = await saveExpense(payload);
    setEditMode(null);
    showMessage(text);
    await loadExpenses();
  } catch (err) {
    showMessage(err.message, true);
  }
});

cancelBtn.addEventListener('click', () => setEditMode(null));

loadExpenses();
