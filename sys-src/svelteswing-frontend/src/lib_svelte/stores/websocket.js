// WebSocketManager in singleton pattern

let webSocketManager = { WebSocket: null, listeners: {} };

// Function to create or retrieve a WebSocket manager instance
export function getWebSocketManager(BACKEND_DATA = null, USER_DATA = null) {

  // if no WebSocketManager is provided, create a new one and establish a connection
  if (!webSocketManager || !webSocketManager.WebSocket || webSocketManager.WebSocket.readyState === WebSocket.CLOSED) {
    webSocketManager.WebSocket = new WebSocket(BACKEND_DATA.webSocket, [USER_DATA.token]);
  }

  return webSocketManager;
}

// Function to dynamically set WebSocket listeners for specific topics
export function addTopicListener(topic, callback) {
  webSocketManager.listeners[topic] = callback;

    if (webSocketManager.WebSocket && webSocketManager.WebSocket.readyState === WebSocket.OPEN) {
        webSocketManager.WebSocket.addEventListener('message', (event) => {
        const eventData = JSON.parse(event.data);
        if (eventData.topic === topic) {
            webSocketManager.listeners[topic](eventData.data);
        }
        });
    }
}
