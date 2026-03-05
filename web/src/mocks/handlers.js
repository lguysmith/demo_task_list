import { http, HttpResponse } from 'msw';

let tasks = [
  { id: 1, text: 'Existing task', done: false }
];
let nextId = 2;

export const handlers = [
  // GET /tasks
  http.get('/tasks', () => {
    return HttpResponse.json(tasks);
  }),

  // POST /tasks
  http.post('/tasks', async ({ request }) => {
    const body = await request.json();
    const newTask = { id: nextId++, text: body.text, done: false };
    tasks.push(newTask);
    return HttpResponse.json(newTask, { status: 201 });
  }),

  // PATCH /tasks/:id
  http.patch('/tasks/:id', async ({ params, request }) => {
    const id = Number(params.id);
    const body = await request.json();

    const task = tasks.find(t => t.id === id);
    if (!task) {
      return HttpResponse.json({ error: 'Not found' }, { status: 404 });
    }

    Object.assign(task, body);
    return HttpResponse.json(task);
  }),

  // DELETE /tasks/:id
  http.delete('/tasks/:id', ({ params }) => {
    const id = Number(params.id);
    tasks = tasks.filter(t => t.id !== id);
    return new HttpResponse(null, { status: 204 });
  })
];
