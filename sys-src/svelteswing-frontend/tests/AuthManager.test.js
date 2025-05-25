import { render, screen } from '@testing-library/svelte';
import userEvent from '@testing-library/user-event';
import { expect, test, vi } from 'vitest';

import AuthManager from '../src/lib_svelte/authentication/AuthManager.svelte';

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

test('renders login form initially', () => {
  mockFetch.mockClear(); // Reset mocks for this test
  render(AuthManager, {
    props: {
      backendData: {
        host: 'http://localhost:8080',
        endpoints: { login: '/login', registration: '/register' },
      },
    },
  });

  expect(screen.getByLabelText('Username')).toBeInTheDocument();
  expect(screen.getByLabelText('Password')).toBeInTheDocument();
  expect(screen.getByRole('button', { name: 'Sign in' })).toBeInTheDocument();
  expect(screen.getByRole('button', { name: 'Sign up' })).toBeInTheDocument();
});

test('switches to registration form when "Sign up" button is clicked', async () => {
  mockFetch.mockClear(); // Reset mocks for this test
  render(AuthManager, {
    props: {
      backendData: {
        host: 'http://localhost:8080',
        endpoints: { login: '/login', registration: '/register' },
      },
    },
  });

  const signUpSwitchButton = screen.getByRole('button', { name: 'Sign up' });
  await userEvent.click(signUpSwitchButton);

  expect(screen.getByLabelText('Repeat Password')).toBeInTheDocument();
  expect(screen.getByRole('button', { name: 'Sign up' })).toBeInTheDocument();
  expect(screen.getByRole('button', { name: 'Sign in' })).toBeInTheDocument();
});

test('submit button is disabled initially and enabled when fields are valid (login)', async () => {
  mockFetch.mockClear(); // Reset mocks for this test
  render(AuthManager, {
    props: {
      backendData: {
        host: 'http://localhost:8080',
        endpoints: { login: '/login', registration: '/register' },
      },
    },
  });

  // The initial button is the disabled button in the {#if allFieldsValid}{:else} block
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

  // IMPORTANT CHANGE HERE: Wait until the button takes on the enabled state
  const enabledSignInButton = await screen.findByRole('button', { name: 'Sign in', enabled: true });

  // Now the button should be enabled
  expect(enabledSignInButton).toBeEnabled();
});

test('calls loginUser function with correct data on sign in', async () => {
  mockFetch.mockClear();
  render(AuthManager, {
    props: {
      backendData: {
        host: 'http://localhost:8080',
        endpoints: { login: '/login', registration: '/register' },
      },
    },
  });

  const usernameInput = screen.getByLabelText('Username');
  const passwordInput = screen.getByLabelText('Password');

  await userEvent.type(usernameInput, 'testuser');
  await userEvent.type(passwordInput, 'testpassword');

  // Wait for the button to be enabled initially (due to allFieldsValid)
  const signInButton = await screen.findByRole('button', { name: 'Sign in', enabled: true });
  expect(signInButton).toBeEnabled();

  // Click the button, which sets `promise`
  await userEvent.click(signInButton);

  // *** Crucial part: Wait for the promise to resolve and the button to become enabled again ***
  // This explicitly waits for the whole async operation (including fetch and .finally) to complete.
  const reEnabledSignInButton = await screen.findByRole('button', { name: 'Sign in', enabled: true });
  expect(reEnabledSignInButton).toBeEnabled(); // Ensure it's re-enabled after the promise resolves

  // Now, assert that fetch was called.
  expect(mockFetch).toHaveBeenCalledTimes(1);

  expect(mockFetch).toHaveBeenCalledWith(
    'http://localhost:8080/login',
    expect.objectContaining({
      method: 'POST',
      headers: { 'Content-Type': 'Application/json' },
      body: JSON.stringify({ username: 'testuser', password: 'testpassword' }),
    })
  );
});

test('calls registerUser function with correct data on sign up', async () => {
  mockFetch.mockClear();
  render(AuthManager, {
    props: {
      backendData: {
        host: 'http://localhost:8080',
        endpoints: { login: '/login', registration: '/register' },
      },
    },
  });

  const signUpSwitchButton = screen.getByRole('button', { name: 'Sign up' });
  await userEvent.click(signUpSwitchButton);

  const usernameInput = screen.getByLabelText('Username');
  const passwordInput = screen.getByLabelText('Password');
  const repeatPasswordInput = screen.getByLabelText('Repeat Password');

  await userEvent.type(usernameInput, 'newuser');
  await userEvent.type(passwordInput, 'newpassword');
  await userEvent.type(repeatPasswordInput, 'newpassword');

  const registerButton = await screen.findByRole('button', { name: 'Sign up', enabled: true });
  expect(registerButton).toBeEnabled();

  await userEvent.click(registerButton);

  // *** Crucial part: Wait for the promise to resolve and the button to become enabled again ***
  const reEnabledRegisterButton = await screen.findByRole('button', { name: 'Sign up', enabled: true });
  expect(reEnabledRegisterButton).toBeEnabled();

  expect(mockFetch).toHaveBeenCalledTimes(1);

  expect(mockFetch).toHaveBeenCalledWith(
    'http://localhost:8080/register',
    expect.objectContaining({
      method: 'POST',
      headers: { 'Content-Type': 'Application/json' },
      body: JSON.stringify({ username: 'newuser', password: 'newpassword' }),
    })
  );
});