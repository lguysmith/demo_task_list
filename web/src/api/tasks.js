const API_URL = '/tasks';

export async function getTasks() {
  const res = await fetch(API_URL);
  return res.json();
}

export async function createTask(text) {
  const res = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text })
  });
  return res.json();
}

export async function updateTask(id, data) {
  const res = await fetch(`${API_URL}/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });
  return res.json();
}

export async function deleteTask(id) {
  await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
}
