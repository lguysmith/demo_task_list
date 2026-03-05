let tasks = [];
let id = 1;

module.exports = {
  getAll: () => tasks,
  create: (text) => {
    const task = { id: id++, text, done: false };
    tasks.push(task);
    return task;
  },
  update: (id, data) => {
    const task = tasks.find(t => t.id === id);
    if (!task) return null;
    Object.assign(task, data);
    return task;
  },
  remove: (id) => {
    tasks = tasks.filter(t => t.id !== id);
  },
  reset: () => {
    tasks = [];
    id = 1;
  }
};