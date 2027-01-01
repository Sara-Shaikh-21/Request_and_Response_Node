const API_URL = 'http://localhost:3000/users';

const form = document.getElementById('appointment-form');
const list = document.getElementById('user-list');
const message = document.getElementById('message');

function showMessage(text, isError = false) {
  message.textContent = text;
  message.className = isError ? 'error' : 'success';
}

function textElement(tag, text, className) {
  const el = document.createElement(tag);
  el.textContent = text;
  if (className) {
    el.className = className;
  }
  return el;
}

function renderUsers(users) {
  list.replaceChildren();

  if (users.length === 0) {
    list.append(textElement('li', 'No appointments booked yet.', 'empty'));
    return;
  }

  for (const user of users) {
    const card = document.createElement('li');
    card.className = 'user-card';

    const info = document.createElement('div');
    info.append(
      textElement('strong', user.name),
      textElement('p', `Email: ${user.email}`),
      textElement('p', `Phone: ${user.phone || '-'} | Date: ${user.date || '-'} | Time: ${user.time || '-'}`),
      textElement('p', `Service: ${user.service || '-'}`)
    );

    const deleteButton = textElement('button', 'Delete');
    deleteButton.type = 'button';
    deleteButton.addEventListener('click', () => deleteUser(user.id));

    card.append(info, deleteButton);
    list.append(card);
  }
}

async function loadUsers() {
  try {
    const response = await fetch(API_URL);
    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.message || 'Failed to load users');
    }
    renderUsers(data);
  } catch (err) {
    showMessage(err.message, true);
  }
}

async function createUser(payload) {
  const response = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.message || 'Failed to book appointment');
  }
  return data;
}

async function deleteUser(id) {
  try {
    const response = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.message || 'Failed to delete user');
    }
    showMessage('Appointment deleted.');
    await loadUsers();
  } catch (err) {
    showMessage(err.message, true);
  }
}

form.addEventListener('submit', async (event) => {
  event.preventDefault();

  const entries = Object.fromEntries(new FormData(form).entries());
  const payload = Object.fromEntries(
    Object.entries(entries).map(([key, value]) => [key, String(value).trim()])
  );

  try {
    await createUser(payload);
    showMessage('Appointment booked successfully.');
    form.reset();
    await loadUsers();
  } catch (err) {
    showMessage(err.message, true);
  }
});

loadUsers();
