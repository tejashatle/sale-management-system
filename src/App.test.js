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
    expect(screen.getByText(/This is dashboard John Doe/i)).toBeInTheDocument();
  });
});
