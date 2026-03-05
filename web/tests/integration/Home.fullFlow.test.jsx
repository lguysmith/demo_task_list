import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import Home from '../../src/pages/Home';

test('full task flow: load → add → toggle → delete', async () => {
  render(<Home />);
  const taskName = 'New task';

  // 1. LOAD EXISTING TASKS
  expect(await screen.findByText('Existing task')).toBeInTheDocument();

  // 2. ADD A NEW TASK
  const input = screen.getByPlaceholderText(/new task/i);
  const addButton = screen.getByRole('button', { name: /add/i });

  fireEvent.change(input, { target: { value: taskName } });
  fireEvent.click(addButton);

  expect(await screen.findByText(taskName)).toBeInTheDocument();

  // 3. TOGGLE THE NEW TASK
  const checkbox = screen.getAllByRole('checkbox')[1]; // second task is the new one
  fireEvent.click(checkbox);

  await waitFor(() => {
    expect(checkbox.checked).toBe(true);
  });

  // 4. DELETE THE NEW TASK
  const deleteButtons = screen.getAllByRole('button', { name: /delete/i });
  const deleteNewTaskButton = deleteButtons[1]; // second delete button
  fireEvent.click(deleteNewTaskButton);

  await waitFor(() => {
    expect(screen.queryByText(taskName)).not.toBeInTheDocument();
  });
});