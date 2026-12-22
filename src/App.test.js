import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import App from './App';
import { userApiService } from './services/userApi';

jest.mock('./services/userApi', () => ({
  userApiService: {
    validateUser: jest.fn(),
  },
}));

test('redirects to the dashboard after a successful login', async () => {
  userApiService.validateUser.mockResolvedValue({
    data: { fullName: 'John Doe', username: 'john' },
  });

  render(<App />);

  fireEvent.change(screen.getByLabelText(/Enter Username:/i), {
    target: { value: 'john' },
  });
  fireEvent.change(screen.getByLabelText(/Enter Password:/i), {
    target: { value: 'secret' },
  });

  fireEvent.click(screen.getByRole('button', { name: /login/i }));

  await waitFor(() => {
    expect(screen.getByRole('heading', { name: /Main Content Area/i })).toBeInTheDocument();
  });
});

test('collapses to an icon sidebar, restores it, then logs out', async () => {
  userApiService.validateUser.mockResolvedValue({
    data: { fullName: 'John Doe', username: 'john' },
  });

  const { container } = render(<App />);

  fireEvent.change(screen.getByLabelText(/Enter Username:/i), {
    target: { value: 'john' },
  });
  fireEvent.change(screen.getByLabelText(/Enter Password:/i), {
    target: { value: 'secret' },
  });
  fireEvent.click(screen.getByRole('button', { name: /login/i }));

  await screen.findByRole('heading', { name: /Main Content Area/i });
  fireEvent.click(screen.getByRole('button', { name: /Collapse sidebar/i }));
  expect(screen.getByRole('navigation')).toBeInTheDocument();
  expect(screen.getByRole('link', { name: /Dashboard/i })).toBeInTheDocument();
  expect(container.querySelector('.app-sidebar--collapsed')).toBeInTheDocument();
  expect(container.querySelectorAll('.sidebar-icon')).toHaveLength(5);

  fireEvent.click(screen.getByRole('link', { name: /Orders/i }));
  expect(await screen.findByRole('heading', { name: /Main Orders Area/i })).toBeInTheDocument();
  expect(container.querySelector('.app-sidebar--collapsed')).toBeInTheDocument();

  fireEvent.click(screen.getByRole('link', { name: /Stock/i }));
  expect(await screen.findByRole('heading', { name: /Main Stock Area/i })).toBeInTheDocument();
  expect(container.querySelector('.app-sidebar--collapsed')).toBeInTheDocument();

  fireEvent.click(screen.getByRole('button', { name: /Expand sidebar/i }));
  expect(container.querySelector('.app-sidebar--collapsed')).not.toBeInTheDocument();
  expect(screen.getByRole('link', { name: /Dashboard/i })).toBeInTheDocument();

  fireEvent.click(screen.getByRole('button', { name: /Logout/i }));
  expect(await screen.findByLabelText(/Enter Username:/i)).toBeInTheDocument();
});
