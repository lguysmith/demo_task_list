import { useTasks } from '../hooks/useTasks';
import AddTaskForm from '../components/AddTaskForm';
import TaskList from '../components/TaskList';

export default function Home() {
  const { tasks, addTask, toggleDone, removeTask } = useTasks();

  return (
    <>
      <h1>Tasks</h1>
      <AddTaskForm onAdd={addTask} />
      <TaskList tasks={tasks} onToggle={toggleDone} onDelete={removeTask} />
    </>
  );
}
