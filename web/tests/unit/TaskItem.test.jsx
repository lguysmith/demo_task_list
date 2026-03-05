import { render, screen, fireEvent } from '@testing-library/react';
import TaskItem from '../../src/components/TaskItem';

test('toggles the checkbox', () => {
  const task = { id: 1, text: 'Test', done: false };
  const onToggle = vi.fn();
  const onDelete = vi.fn();

  render(<TaskItem task={task} onToggle={onToggle} onDelete={onDelete} />);

  const checkbox = screen.getByRole('checkbox');
  fireEvent.click(checkbox);

  expect(onToggle).toHaveBeenCalledWith(1, true);
});

test('deletes the task', () => {
  const task = { id: 1, text: 'Test', done: false };
  const onToggle = vi.fn();
  const onDelete = vi.fn();

  render(<TaskItem task={task} onToggle={onToggle} onDelete={onDelete} />);

  const deleteButton = screen.getByRole('button', { name: /delete/i });
  fireEvent.click(deleteButton);

  expect(onDelete).toHaveBeenCalledWith(1);
});