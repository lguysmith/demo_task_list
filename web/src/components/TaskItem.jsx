export default function TaskItem({ task, onToggle, onDelete }) {
  return (
    <li>
      <input
        type="checkbox"
        checked={task.done}
        onChange={e => onToggle(task.id, e.target.checked)}
      />
      {task.text}
      <button onClick={() => onDelete(task.id)}>Delete</button>
    </li>
  );
}
