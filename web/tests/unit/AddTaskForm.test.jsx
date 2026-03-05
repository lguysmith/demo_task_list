import { render, screen, fireEvent } from '@testing-library/react';
import AddTaskForm from '../../src/components/AddTaskForm';

test('submits the entered text and clears the input', () => {
  const handleAdd = vi.fn(); // mock function

  render(<AddTaskForm onAdd={handleAdd} />);

  const input = screen.getByPlaceholderText(/new task/i);
  const button = screen.getByRole('button', { name: /add/i });

  fireEvent.change(input, { target: { value: 'Buy milk' } });
  fireEvent.click(button);

  expect(handleAdd).toHaveBeenCalledWith('Buy milk');
  expect(input.value).toBe('');
});
