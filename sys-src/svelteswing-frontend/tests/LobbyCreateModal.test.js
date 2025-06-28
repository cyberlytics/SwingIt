import { render, screen, fireEvent } from '@testing-library/svelte';
import { vi, test, expect, beforeEach, afterEach } from 'vitest';
import CreateLobby from '../src/lib_svelte/lobby/create/lobbyCreateModal.svelte'; // Adjust the path as necessary

// Mock svelte getContext
let userDataMock;
let backendDataMock;
let optionsMock;

vi.mock('svelte', async (original) => {
  const mod = await original();
  return {
    ...mod,
    getContext: vi.fn((key) => {
      if (key === 'USER_DATA') return userDataMock;
      if (key === 'BACKEND_DATA') return backendDataMock;
      return undefined;
    }),
  };
});

// Mock apiRequest service
vi.mock('../src/lib_svelte/services/requests', () => ({
  apiRequest: vi.fn(),
}));

// Import the mocked apiRequest
import { apiRequest } from '../src/lib_svelte/services/requests';

beforeEach(() => {
  userDataMock = { username: 'testuser', token: 'fake-token' };
  backendDataMock = {
    host: 'http://localhost',
    endpoints: {
      createLobby: '/api/createLobby',
      joinLobby: '/api/joinLobby',
    },
  };
  optionsMock = {
    home: vi.fn(),
    joinLobby: vi.fn(),
  };

  // Clear all mocks before each test
  vi.clearAllMocks();
});

afterEach(() => {
  vi.resetAllMocks();
});

test('renders correctly with default lobby name', () => {
  render(CreateLobby, { props: { options: optionsMock } });

  // Check if the lobby name input is present and has the default value
  const lobbyNameInput = screen.getByDisplayValue("testuser's Lobby");
  expect(lobbyNameInput).toBeInTheDocument();

  // Check if the "Back" and "CREATE" buttons are present
  expect(screen.getByRole('button', { name: '← Back' })).toBeInTheDocument();
  expect(screen.getByRole('button', { name: 'CREATE' })).toBeInTheDocument();
});

test('navigates back when "← Back" button is clicked', async () => {
  render(CreateLobby, { props: { options: optionsMock } });

  const backButton = screen.getByRole('button', { name: '← Back' });
  await fireEvent.click(backButton);

  expect(optionsMock.home).toHaveBeenCalledTimes(1);
});

test('creates a lobby and joins it on "CREATE" button click', async () => {
  // Mock successful createLobby API response
  apiRequest.mockImplementationOnce((url, config) => {
    if (url === backendDataMock.host + backendDataMock.endpoints.createLobby) {
      return Promise.resolve({ id: 'new-lobby-id' });
    }
    return Promise.resolve({}); // For joinLobby
  });

  render(CreateLobby, { props: { options: optionsMock } });

  const createButton = screen.getByRole('button', { name: 'CREATE' });
  await fireEvent.click(createButton);

  // Expect createLobby API call
  expect(apiRequest).toHaveBeenCalledWith(
    'http://localhost/api/createLobby',
    expect.objectContaining({
      method: 'POST',
      body: JSON.stringify({ name: "testuser's Lobby" }),
      headers: { Authorization: 'Bearer fake-token' },
    })
  );

  // Expect joinLobby API call after successful creation
  expect(apiRequest).toHaveBeenCalledWith(
    'http://localhost/api/joinLobby',
    expect.objectContaining({
      method: 'POST',
      body: JSON.stringify({ lobbyId: 'new-lobby-id' }),
      headers: { Authorization: 'Bearer fake-token' },
    })
  );

  // Expect options.joinLobby to be called with the new lobby ID
  expect(optionsMock.joinLobby).toHaveBeenCalledTimes(1);
  expect(optionsMock.joinLobby).toHaveBeenCalledWith('new-lobby-id');
});

test('handles lobby creation error gracefully', async () => {
  // Mock failed createLobby API response
  const consoleErrorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});

  apiRequest.mockImplementationOnce((url, config) => {
    if (url === backendDataMock.host + backendDataMock.endpoints.createLobby) {
      return Promise.reject(new Error('Failed to create lobby'));
    }
    return Promise.resolve({});
  });

  render(CreateLobby, { props: { options: optionsMock } });

  const createButton = screen.getByRole('button', { name: 'CREATE' });
  await fireEvent.click(createButton);

  // Expect error to be logged
  expect(consoleErrorSpy).toHaveBeenCalledWith(new Error('Failed to create lobby'));

  // Expect joinLobby and options.joinLobby not to be called
  expect(apiRequest).toHaveBeenCalledTimes(1); // Only createLobby was attempted
  expect(optionsMock.joinLobby).not.toHaveBeenCalled();

  consoleErrorSpy.mockRestore();
});

test('allows changing lobby name', async () => {
  render(CreateLobby, { props: { options: optionsMock } });

  const lobbyNameInput = screen.getByDisplayValue("testuser's Lobby");
  await fireEvent.input(lobbyNameInput, { target: { value: 'My Custom Lobby' } });

  expect(lobbyNameInput.value).toBe('My Custom Lobby');

  // Now click create and verify the new name is sent
  apiRequest.mockImplementationOnce((url, config) => {
    if (url === backendDataMock.host + backendDataMock.endpoints.createLobby) {
      return Promise.resolve({ id: 'new-lobby-id' });
    }
    return Promise.resolve({});
  });

  const createButton = screen.getByRole('button', { name: 'CREATE' });
  await fireEvent.click(createButton);

  expect(apiRequest).toHaveBeenCalledWith(
    'http://localhost/api/createLobby',
    expect.objectContaining({
      method: 'POST',
      body: JSON.stringify({ name: 'My Custom Lobby' }),
    })
  );
});