<script>
    import { onMount } from 'svelte';
    import { getContext } from 'svelte';
    import { apiRequest } from '../services/requests';
    import { addTopicListener } from '../stores/websocket';


    let backendData = getContext("BACKEND_DATA")
    let userData = getContext("USER_DATA")

    let { selectedLobbyId } = $props();

    let messages = $state([]);
    let newMessage = $state('');
    let username = userData.username; 

    onMount(async () => {
        try {
            const data = await apiRequest(`${backendData.host + backendData.endpoints.chatHistory}?lobbyId=${selectedLobbyId}`, {
                method: 'GET',
                headers: {
                            "Authorization": `Bearer ${userData.token}`
                        }
            });
            messages = data.map(msg => ({ 
            id: Date.now() * Math.random(), 
            user: msg.username,
            text: msg.message,
            timestamp: new Date(msg.timestamp)
            }));
        } catch (error) {
            console.error('Fehler beim Laden der Chat-Historie:', error);
        }
    });

    async function sendMessage() {
      if (newMessage.trim() === '') return;

      try {
        await apiRequest(backendData.host + backendData.endpoints.chatSend, {
          method: 'POST',
          body: JSON.stringify({ lobbyId: selectedLobbyId, message: newMessage }), 
          headers: {
            "Authorization": `Bearer ${userData.token}`
          }
        });
        
        // only clear on successful send
        newMessage = '';

      } catch (error) {
        console.error('Fehler beim Senden der Nachricht:', error);
        return;
      }
    
    }

    // websocket connection for real-time updates
    // const socket = new WebSocket(backendData.websocket, [userData.token]);
    // socket.onmessage = (event) => {
    //     const data = JSON.parse(event.data);
    //     if(data.topic !== 'chatMessage') return; // ignore other topics
    //     const message = data.data;
    //     messages = [...messages, {
    //         id: message.id,
    //         user: message.username,
    //         text: message.message,
    //         timestamp: new Date(message.timestamp)
    //     }];
    // };
    // 
    
    addTopicListener('chatMessage', (data) => {
        const message = data.data;
        messages = [...messages, {
            id: message.id,
            user: message.username,
            text: message.message,
            timestamp: new Date(message.timestamp)
        }];
    });

    function formatTimestamp(timestamp) {
        return timestamp.toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit', timeZone: 'UTC' });
    }
</script>

<div class="chat-container">
  <div class="messages-area">
    {#if messages.length === 0}
      <p class="no-messages">No Messages yet. Start a conversation!</p>
    {:else}
      {#each messages as msg (msg.id)}
        <div class="message" class:own-message={msg.user === username}>
          <div class="message-header">
            <span class="username">{msg.user === username ? 'You' : msg.user}</span>
            <span class="timestamp">{formatTimestamp(msg.timestamp)}</span>
          </div>
          <div class="message-text">{msg.text}</div>
        </div>
      {/each}
    {/if}
  </div>
  <div class="input-area">
    <input
      type="text"
      bind:value={newMessage}
      placeholder="Write Message..."
      onkeydown={(e) => e.key === 'Enter' && sendMessage()}
    />
    <button onclick={sendMessage}>Send</button>
  </div>
</div>

<style>
  .chat-container {
    display: flex;
    flex-direction: column;
    height: 100%; 
    background-color: #f4f4f4;
    border-radius: 10px;
    overflow: hidden;
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  }

  .messages-area {
    flex-grow: 1;
    padding: 15px;
    overflow-y: auto;
    display: flex;
    flex-direction: column;
    gap: 10px;
  }

  .no-messages {
    text-align: center;
    color: #777;
    margin-top: auto;
    margin-bottom: auto;
  }

  .message {
    padding: 10px 15px;
    border-radius: 10px;
    max-width: 70%;
    word-wrap: break-word;
    background-color: #c5c5c5;
    align-self: flex-start;
    color: black;
  }

  .message.own-message {
    background-color: #f3b079; 
    color: black;
    align-self: flex-end; 
  }

  .message-header {
    display: flex;
    justify-content: space-between;
    margin-bottom: 5px;
    font-size: 0.8em;
  }

  .message.own-message .message-header .username {
    color: black; 
  }

  .message.own-message .message-header .timestamp {
    color: black; 
  }

  .username {
    font-weight: bold;
    color: black;
    margin-right: 8px;
  }

  .timestamp {
    color: black;
  }

  .message-text {
    font-size: 0.95em;
  }

  .input-area {
    display: flex;
    padding: 10px;
    border-top: 1px solid #ddd;
    background-color: #fff;
  }

  .input-area input {
    flex-grow: 1;
    padding: 10px;
    border: 1px solid #ccc;
    border-radius: 10px;
    margin-right: 10px;
    font-size: 0.95em;
  }

  .input-area input:focus {
    outline: none;
    border-color: #f3b079;
  }

  .input-area button {
    padding: 10px 20px;
    background-color: #f3b079;
    color: black;
    border: none;
    border-radius: 10px;
    cursor: pointer;
    font-size: 0.95em;
    transition: background-color 0.2s ease;
  }

  .input-area button:hover {
    background-color: #f7cdab;
  }

  .messages-area::-webkit-scrollbar {
    width: 8px;
  }

  .messages-area::-webkit-scrollbar-track {
    background: #f1f1f1;
    border-radius: 10px;
  }

  .messages-area::-webkit-scrollbar-thumb {
    background: #888;
    border-radius: 10px;
  }

  .messages-area::-webkit-scrollbar-thumb:hover {
    background: #555;
  }
</style>