export const BACKEND_DATA = {
  host: "http://localhost",
  endpoints: {
    login: "/api/loginUser",
    registration: "/api/registerUser",
    searchLobbys: "/api/searchLobbys",
    createLobby: "/api/createLobby",
    getMaps: "/api/getMaps",
    playerCount: "/api/playerCount",
    playerNames: "/api/playerNames",
    joinLobby: "/api/joinLobby",
    leaveLobby: "/api/leaveLobby",
    chatHistory: "/api/chat/history",
    chatSend: "/api/chat/send",
    checkOwnership: "/api/checkOwnership",
    startGame: "/api/startGame",
    ballMoved: "/api/ballMoved",
    goalReached: "/api/goalReached",
    setOptions: "/api/setOptions",
    getOptions: "/api/getOptions",
  },
  webSocket: "/socket",
}

// API helper function
export const apiRequest = async (url, options = {}) => {
  try {
    const response = await fetch(url, {
      ...options,
      credentials: 'include',
      headers: {
        ...options.headers,
        'Content-Type': 'application/json',
      },
    })
    
    if (!response.ok) {
      throw new Error('API request failed');
    }


    const data = await response.json();
    return data

  } catch (error) {
    throw error;
  }
};
