import { render, screen } from '@testing-library/react';
import TaskList from '../../src/components/TaskList';

test('renders a list of tasks', () => {
  const tasks = [
    { id: 1, text: 'This is task A', done: false },
    { id: 2, text: 'This is task B', done: true }
  ];

  render(<TaskList tasks={tasks} onToggle={() => {}} onDelete={() => {}} />);

  expect(screen.getByText('This is task A')).toBeInTheDocument();
  expect(screen.getByText('This is task B')).toBeInTheDocument();
});
