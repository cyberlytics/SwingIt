// user management
export { registerUserHandler } from './registerUserHandler.js';
export { loginUserHandler } from './loginUserHandler.js';
export { authHandler } from './authHandler.js';
export { userDisconnectHandler } from './userDisconnectHandler.js';

// lobby management
export { createLobbyHandler } from './createLobbyHandler.js';
export { searchLobbysHandler } from './searchLobbysHandler.js';
export { playerCountHandler } from './playerCountHandler.js';
export { checkOwnership } from './checkOwnershipHandler.js'

export { playerNameHandler } from './playerNameHandler.js';
export { joinLobbyHandler } from './joinLobbyHandler.js';
export { leaveLobbyHandler } from './leaveLobbyHandler.js';
export { startGameHandler } from './startGameHandler.js'

export { setGameOptions, getGameOptions } from './gameOptionsHandler.js'

// chat management
export { chatHistoryHandler } from './chatHistoryHandler.js';
export { chatSendMessageHandler } from './chatSendMessageHandler.js';

// gameplay management
export { ballMovedHandler } from './ballMovedHandler.js';
export { goalReachedHandler } from './goalReachedHandler.js';