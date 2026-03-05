import { useEffect, useState } from 'react';
import { getTasks, createTask, updateTask, deleteTask } from '../api/tasks';

export function useTasks() {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    getTasks().then(setTasks);
  }, []);

  async function addTask(text) {
    const newTask = await createTask(text);
    setTasks(prev => [...prev, newTask]);
  }

  async function toggleDone(id, done) {
    const updated = await updateTask(id, { done });
    setTasks(prev => prev.map(t => t.id === id ? updated : t));
  }

  async function removeTask(id) {
    await deleteTask(id);
    setTasks(prev => prev.filter(t => t.id !== id));
  }

  return { tasks, addTask, toggleDone, removeTask };
}
