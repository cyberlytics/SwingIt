import { render, screen, waitFor } from '@testing-library/svelte';
import userEvent from '@testing-library/user-event';
import { expect, test, vi, beforeEach } from 'vitest';
import { apiRequest } from '../src/lib_svelte/services/requests';

import AuthManager from '../src/lib_svelte/authentication/AuthManager.svelte';

// Mock apiRequest
vi.mock('../src/lib_svelte/services/requests', () => ({
  apiRequest: vi.fn(() =>
    new Promise(resolve =>
      setTimeout(() => {
        resolve({
          id: 'test-id',
          token: 'test-token',
          message: 'Success'
        });
      }, 10)
    )
  )
}));

// Mock BACKEND_DATA and USER_DATA
vi.mock('svelte', async (original) => {
  const mod = await original();
  return {
    ...mod,
    getContext: vi.fn((key) => {
      if (key === "BACKEND_DATA") {
        return {
          host: 'http://localhost',
          endpoints: { login: '/api/login', registration: '/api/register' },
        };
      }
      if (key === "USER_DATA") {
        return { id: 'test-user', name: 'Test User' };
      }
    }),
  };
});

// Mock the global fetch function
const mockFetch = vi.fn(() =>
  Promise.resolve({
    status: 200,
    json: () => Promise.resolve({ message: 'Success' }),
  })
);
global.fetch = mockFetch;

// Mock console.log
global.console = { ...global.console, log: vi.fn() };

beforeEach(() => {
  apiRequest.mockClear();
  mockFetch.mockClear();
});

test('renders login form initially', () => {
  mockFetch.mockClear(); 
  render(AuthManager);

  expect(screen.getByLabelText('Username')).toBeInTheDocument();
  expect(screen.getByLabelText('Password')).toBeInTheDocument();
  expect(screen.getByRole('button', { name: 'Sign in' })).toBeInTheDocument();
  expect(screen.getByRole('button', { name: 'Sign up' })).toBeInTheDocument();
});

test('switches to registration form when "Sign up" button is clicked', async () => {
  mockFetch.mockClear(); 
  render(AuthManager);

  const signUpSwitchButton = screen.getByRole('button', { name: 'Sign up' });
  await userEvent.click(signUpSwitchButton);

  expect(screen.getByLabelText('Repeat Password')).toBeInTheDocument();
  expect(screen.getByRole('button', { name: 'Sign up' })).toBeInTheDocument();
  expect(screen.getByRole('button', { name: 'Sign in' })).toBeInTheDocument();
});

test('submit button is disabled initially and enabled when fields are valid (login)', async () => {
  mockFetch.mockClear(); 
  render(AuthManager);

  const signInButton = screen.getByRole('button', { name: 'Sign in' });
  const usernameInput = screen.getByLabelText('Username');
  const passwordInput = screen.getByLabelText('Password');

  // Button should be disabled initially
  expect(signInButton).toBeDisabled();

  // Enter username
  await userEvent.type(usernameInput, 'testuser');
  expect(signInButton).toBeDisabled(); // Still disabled because password is missing

  // Enter password
  await userEvent.type(passwordInput, 'testpassword');

  const enabledSignInButton = await screen.findByRole('button', { name: 'Sign in'});

  // Now the button should be enabled
  expect(enabledSignInButton).toBeEnabled();
});

test('calls loginUser function with correct data on sign in', async () => {
  mockFetch.mockClear();
  const mockOnSuccess = vi.fn();

 render(AuthManager, {
    props: {
      userData: { id: 'test-user', name: 'Test User' },
      onSuccess: mockOnSuccess // Pass the mock function as a prop
    }
  });

  const usernameInput = screen.getByLabelText('Username');
  const passwordInput = screen.getByLabelText('Password');

  await userEvent.type(usernameInput, 'testuser');
  await userEvent.type(passwordInput, 'testpassword');

  // Wait for the button to be enabled initially (due to allFieldsValid)
  const signInButton = await screen.findByRole('button', { name: 'Sign in'});
  expect(signInButton).toBeEnabled();

  // Click the button, which sets `promise`
  await userEvent.click(signInButton);

  expect(screen.getByRole('button', { name: 'Sign in' })).toBeDisabled();

  expect(apiRequest).toHaveBeenCalledTimes(1);
  expect(apiRequest).toHaveBeenCalledWith(
    'http://localhost/api/login',
    expect.objectContaining({
      method: 'POST',
      body: JSON.stringify({ username: 'testuser', password: 'testpassword' }),
    })
  );

  await waitFor(() => {
    expect(screen.getByRole('button', { name: 'Sign in' })).toBeEnabled();
    expect(mockOnSuccess).toHaveBeenCalledTimes(1); // Optionally, assert that the callback was called
  });
});

test('calls registerUser function with correct data on sign up', async () => {
  mockFetch.mockClear();
  render(AuthManager, {
  props: {
    userData: { id: 'test-user', name: 'Test User' }
  }
});

  const signUpSwitchButton = screen.getByRole('button', { name: 'Sign up' });
  await userEvent.click(signUpSwitchButton);

  const usernameInput = screen.getByLabelText('Username');
  const passwordInput = screen.getByLabelText('Password');
  const repeatPasswordInput = screen.getByLabelText('Repeat Password');

  await userEvent.type(usernameInput, 'newuser');
  await userEvent.type(passwordInput, 'newpassword');
  await userEvent.type(repeatPasswordInput, 'newpassword');

  const registerButton = await screen.findByRole('button', { name: 'Sign up' });
  expect(registerButton).toBeEnabled();

  await userEvent.click(registerButton);

  const signInButton = await screen.findByRole('button', { name: 'Sign in' });
  expect(signInButton).toBeInTheDocument();

  expect(apiRequest).toHaveBeenCalledTimes(1);
  expect(apiRequest).toHaveBeenCalledWith(
    'http://localhost/api/register',
    expect.objectContaining({
      method: 'POST',
      body: JSON.stringify({ username: 'newuser', password: 'newpassword' }),
    })
  );
});