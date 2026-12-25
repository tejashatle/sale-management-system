import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import App from './App';
import { userApiService } from './services/userApi';
import { stockApiService } from './services/stockApi';

beforeEach(() => {
  localStorage.clear();
});

jest.mock('./services/userApi', () => ({
  userApiService: {
    validateUser: jest.fn(),
  },
}));

jest.mock('./services/stockApi', () => ({
  stockApiService: {
    addStock: jest.fn(),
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

test('restores the signed-in user after the app is reloaded', async () => {
  userApiService.validateUser.mockResolvedValue({
    data: { fullName: 'John Doe', username: 'john', password: 'secret' },
  });

  const { unmount } = render(<App />);

  fireEvent.change(screen.getByLabelText(/Enter Username:/i), {
    target: { value: 'john' },
  });
  fireEvent.change(screen.getByLabelText(/Enter Password:/i), {
    target: { value: 'secret' },
  });
  fireEvent.click(screen.getByRole('button', { name: /login/i }));

  await screen.findByRole('heading', { name: /Main Content Area/i });
  await waitFor(() => {
    expect(JSON.parse(localStorage.getItem('salesManagementUser'))).toEqual({
      fullName: 'John Doe',
      username: 'john',
    });
  });

  unmount();
  render(<App />);

  expect(await screen.findByRole('heading', { name: /Main Content Area/i })).toBeInTheDocument();
  expect(userApiService.validateUser).toHaveBeenCalledTimes(1);
});

test('clears the saved user when logging out', async () => {
  localStorage.setItem('salesManagementUser', JSON.stringify({ username: 'john' }));
  window.history.replaceState({}, '', '/dashboard');

  render(<App />);

  await screen.findByRole('heading', { name: /Main Content Area/i });
  fireEvent.click(screen.getByRole('button', { name: /Logout/i }));

  expect(await screen.findByLabelText(/Enter Username:/i)).toBeInTheDocument();
  await waitFor(() => {
    expect(localStorage.getItem('salesManagementUser')).toBeNull();
  });
});

test('shows the signed-in user above logout on every app screen', async () => {
  localStorage.setItem('salesManagementUser', JSON.stringify({
    fullName: 'John Doe',
    username: 'john',
    email: 'john@example.com',
  }));
  window.history.replaceState({}, '', '/dashboard');

  const { container } = render(<App />);

  expect(await screen.findByText('John Doe')).toBeInTheDocument();
  expect(screen.getByText('john@example.com')).toBeInTheDocument();
  expect(container.querySelector('.sidebar-user').nextElementSibling).toBe(
    container.querySelector('.sidebar-logout')
  );
  expect(screen.queryByRole('separator')).not.toBeInTheDocument();

  fireEvent.click(screen.getByRole('link', { name: /Orders/i }));
  expect(await screen.findByText('john@example.com')).toBeInTheDocument();

  fireEvent.click(screen.getByRole('link', { name: /Sells/i }));
  expect(await screen.findByText('john@example.com')).toBeInTheDocument();

  fireEvent.click(screen.getByRole('link', { name: /Stock/i }));
  expect(await screen.findByText('john@example.com')).toBeInTheDocument();
  expect(screen.queryByRole('separator')).not.toBeInTheDocument();
});

test('adds stock from the modal and keeps it when navigating away', async () => {
  localStorage.setItem('salesManagementUser', JSON.stringify({ username: 'john' }));
  window.history.replaceState({}, '', '/stock');
  stockApiService.addStock.mockResolvedValue({
    data: {
      id: 1,
      productName: 'Coffee beans',
      description: 'Medium roast, 1 kg bag',
      category: 'Beverages',
      vendorName: 'North Roasters',
      buyingPrice: 24.5,
    },
  });

  render(<App />);

  await screen.findByRole('heading', { name: /Main Stock Area/i });
  fireEvent.click(screen.getByRole('button', { name: /New stock/i }));

  expect(screen.getByRole('dialog', { name: /Add stock/i })).toBeInTheDocument();

  fireEvent.change(screen.getByLabelText(/Product name/i), {
    target: { value: 'Coffee beans' },
  });
  fireEvent.change(screen.getByLabelText(/Category/i), {
    target: { value: 'Beverages' },
  });
  fireEvent.change(screen.getByLabelText(/Description/i), {
    target: { value: 'Medium roast, 1 kg bag' },
  });
  fireEvent.change(screen.getByLabelText(/Vendor name/i), {
    target: { value: 'North Roasters' },
  });
  fireEvent.change(screen.getByLabelText(/Buying price/i), {
    target: { value: '24.5' },
  });

  fireEvent.click(screen.getByRole('button', { name: /Add stock/i }));

  await waitFor(() => {
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });
  expect(screen.getByRole('row', {
    name: /Coffee beans.*Medium roast.*Beverages.*North Roasters.*24.50/i,
  })).toBeInTheDocument();

  fireEvent.click(screen.getByRole('link', { name: /Orders/i }));
  fireEvent.click(screen.getByRole('link', { name: /Stock/i }));

  expect(await screen.findByRole('row', {
    name: /Coffee beans.*Medium roast.*Beverages.*North Roasters.*24.50/i,
  })).toBeInTheDocument();
});

test('keeps the add-stock form open and shows an error when saving fails', async () => {
  localStorage.setItem('salesManagementUser', JSON.stringify({ username: 'john' }));
  window.history.replaceState({}, '', '/stock');
  stockApiService.addStock.mockRejectedValueOnce(new Error('Network Error'));

  render(<App />);

  await screen.findByRole('heading', { name: /Main Stock Area/i });
  fireEvent.click(screen.getByRole('button', { name: /New stock/i }));
  fireEvent.change(screen.getByLabelText(/Product name/i), { target: { value: 'Coffee beans' } });
  fireEvent.change(screen.getByLabelText(/Category/i), { target: { value: 'Beverages' } });
  fireEvent.change(screen.getByLabelText(/Description/i), { target: { value: 'Medium roast' } });
  fireEvent.change(screen.getByLabelText(/Vendor name/i), { target: { value: 'North Roasters' } });
  fireEvent.change(screen.getByLabelText(/Buying price/i), { target: { value: '24.5' } });
  fireEvent.click(screen.getByRole('button', { name: /Add stock/i }));

  expect(await screen.findByRole('alert')).toHaveTextContent(/Unable to add product/i);
  expect(screen.getByRole('dialog', { name: /Add stock/i })).toBeInTheDocument();
});

test('saves stock with the signed-in user association', async () => {
  localStorage.setItem('salesManagementUser', JSON.stringify({ id: 42, username: 'john' }));
  window.history.replaceState({}, '', '/stock');
  stockApiService.addStock.mockResolvedValue({ data: { id: 1 } });

  render(<App />);

  await screen.findByRole('heading', { name: /Main Stock Area/i });
  fireEvent.click(screen.getByRole('button', { name: /New stock/i }));
  fireEvent.change(screen.getByLabelText(/Product name/i), { target: { value: 'Coffee beans' } });
  fireEvent.change(screen.getByLabelText(/Category/i), { target: { value: 'Beverages' } });
  fireEvent.change(screen.getByLabelText(/Description/i), { target: { value: 'Medium roast' } });
  fireEvent.change(screen.getByLabelText(/Vendor name/i), { target: { value: 'North Roasters' } });
  fireEvent.change(screen.getByLabelText(/Buying price/i), { target: { value: '24.5' } });
  fireEvent.click(screen.getByRole('button', { name: /Add stock/i }));

  await waitFor(() => {
    expect(stockApiService.addStock).toHaveBeenCalledWith({
      productName: 'Coffee beans',
      description: 'Medium roast',
      category: 'Beverages',
      vendorName: 'North Roasters',
      buyingPrice: '24.5',
      user: { id: 42 },
    });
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
  expect(localStorage.getItem('salesManagementUser')).toBeNull();
});
