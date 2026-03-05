const request = require('supertest');
const app = require('../../src/app');
const db = require('../../src/db');

beforeEach(() => {
  db.reset();
});

describe('Create task', () => {
  it('creates a task', async () => {
    const res = await request(app)
      .post('/tasks')
      .send({ text: 'Test task' });

    expect(res.status).toBe(201);
    expect(res.body.text).toBe('Test task');
  });
});

describe('GET /tasks', () => {
  it('returns tasks that were previously created', async () => {
    const taskName = 'Learn testing ' + Math.random();
    // Arrange: create a task using the API
    const createRes = await request(app)
      .post('/tasks')
      .send({ text: taskName });

    expect(createRes.status).toBe(201);

    // Act: fetch all tasks
    const getRes = await request(app).get('/tasks');

    // Assert: the created task should be in the list
    expect(getRes.status).toBe(200);
    expect(getRes.body.length).toBeGreaterThan(0);
    console.log(getRes.body);

    const task = getRes.body.find(t => t.id === createRes.body.id);
    expect(task).toBeDefined();
    expect(task.text).toBe(taskName);
  });
});
describe('UPDATE /tasks', () => {
  it('Gives a 404 error when the id is not found', async () => {
    const res = await request(app)
      .patch('/tasks/9999')
      .send({ text: 'Updated text' });
    expect(res.status).toBe(404);
  });
  it('updates a task that was previously created', async () => {
    const taskName = 'Update task ' + Math.random();
    // Arrange: create a task using the API
    const createRes = await request(app)
      .post('/tasks')
      .send({ text: taskName });

    expect(createRes.status).toBe(201);

    // Update the task
    const updatedText = 'Updated task ' + Math.random();
    const updateRes = await request(app)
      .patch(`/tasks/${createRes.body.id}`)
      .send({ text: updatedText });

    expect(updateRes.status).toBe(200);
    expect(updateRes.body.text).toBe(updatedText);
  });
  it('marks a task as done', async () => {
  const createRes = await request(app)
    .post('/tasks')
    .send({ text: 'Finish tests' });

  const updateRes = await request(app)
    .patch(`/tasks/${createRes.body.id}`)
    .send({ done: true });

  expect(updateRes.status).toBe(200);
  expect(updateRes.body.done).toBe(true);
});
});
describe('DELETE /tasks', () => {
    it('deletes a task that was previously created', async () => {
      const taskName = 'Delete task ' + Math.random();
      // Arrange: create a task using the API
      const createRes = await request(app)
        .post('/tasks')
        .send({ text: taskName });
  
      expect(createRes.status).toBe(201);
  
      // Act: delete the task
      const deleteRes = await request(app)
        .delete(`/tasks/${createRes.body.id}`);
  
      expect(deleteRes.status).toBe(204);
  
      // Assert: the task should no longer be in the list
      const getRes = await request(app).get('/tasks');
      expect(getRes.status).toBe(200);
      const task = getRes.body.find(t => t.id === createRes.body.id);
      expect(task).toBeUndefined();
    });
    it('returns 204 when deleting a non-existing task', async () => {
      const deleteRes = await request(app)
        .delete('/tasks/9999');
  
      expect(deleteRes.status).toBe(204);
    });
});