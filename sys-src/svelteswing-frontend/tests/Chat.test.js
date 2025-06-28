import { test, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/svelte';
import { getContext } from 'svelte';
import Chat from '../src/lib_svelte/ui/Chat.svelte';
import { apiRequest } from '../src/lib_svelte/services/requests';

// Mock external dependencies
vi.mock('../src/lib_svelte/services/requests', () => ({
    apiRequest: vi.fn()
}));

vi.mock('../src/lib_svelte/stores/websocket', () => ({
    addTopicListener: vi.fn()
}));

// Mock getContext
vi.mock('svelte', async () => {
    const actual = await vi.importActual('svelte');
    return {
        ...actual,
        getContext: vi.fn()
    }
});

beforeEach(() => {
    vi.clearAllMocks();
    
    getContext.mockImplementation((key) => {
        if (key === 'BACKEND_DATA') {
            return {
                host: 'http://localhost:3000',
                endpoints: {
                    chatHistory: '/chat/history',
                    chatSend: '/chat/send'
                }
            };
        }
        if (key === 'USER_DATA') {
            return {
                username: 'TestUser',
                token: 'test-token'
            };
        }
    });

    // Mock api request
    apiRequest.mockResolvedValue([
        {
            username: 'TestUser',
            message: 'Hallo',
            timestamp: '2025-06-28T10:00:00Z'
        }
    ]);
});

test('should load chat-history when mounting', async () => {
    render(Chat, { selectedLobbyId: '123' });
    
    expect(apiRequest).toHaveBeenCalledWith(
        'http://localhost:3000/chat/history?lobbyId=123',
        {
            method: 'GET',
            headers: {
                "Authorization": "Bearer test-token"
            }
        }
    );

    // waiting for message to render
    const message = await screen.findByText('Hallo');
    expect(message).toBeInTheDocument();
});

test('should be able to send message', async () => {
    render(Chat, { selectedLobbyId: '123' });

    const input = screen.getByPlaceholderText('Write Message...');
    const sendButton = screen.getByText('Send');

    await fireEvent.input(input, { target: { value: 'Test Message' } });
    await fireEvent.click(sendButton);

    expect(apiRequest).toHaveBeenCalledWith(
        'http://localhost:3000/chat/send',
        {
            method: 'POST',
            body: JSON.stringify({ 
                lobbyId: '123', 
                message: 'Test Message' 
            }),
            headers: {
                "Authorization": "Bearer test-token"
            }
        }
    );
});

test('should not be able to send empty message', async () => {
    render(Chat, { selectedLobbyId: '123' });

    const sendButton = screen.getByText('Send');
    await fireEvent.click(sendButton);

    // Check if api request is empty
    expect(apiRequest).not.toHaveBeenCalledWith(
        expect.stringContaining('/chat/send'),
        expect.any(Object)
    );
});

test('should show new messages', async () => {
    const { container } = render(Chat, { selectedLobbyId: '123' });

    // get websocket callback
    const { addTopicListener } = await import('../src/lib_svelte/stores/websocket');
    const mockCallback = addTopicListener.mock.calls[0][1];

    // simulate websocket message
    mockCallback({
        id: '1',
        username: 'AnotherUser',
        message: 'Websocket Nachricht',
        timestamp: new Date().toISOString()
    });

    // Wait for DOM to update
    await waitFor(() => {
        const messageElements = container.querySelectorAll('.message-text');
        const messageFound = Array.from(messageElements).some(
            element => element.textContent === 'Websocket Nachricht'
        );
        expect(messageFound).toBe(true);
    });
});
