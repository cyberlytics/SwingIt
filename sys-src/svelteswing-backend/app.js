import express from "express";
import * as handler from "./handler/handlerCollection.js";
import { config } from "./config.js";
import { WebSocketServer } from 'ws';
import jwt from "jsonwebtoken";
import cors from "cors";

const PORT = config.port;
const app = express();
app.use(
  express.json(),
  cors({
    origin: "http://127.0.0.1",
    credentials: true 
  })
);

// send back hello world json object
app.get("/api/hello", (req, res) => {
  res.send({
    msg:"Hello world"
  })
});

const wss = new WebSocketServer({ port: 8888 });

wss.on('connection', (ws, req) => {

  // the Bearer token gets sent as the protocol version
  // beacause the client is a browser and
  // the browser does not support custom headers in WebSocket connections
  const token = req.headers['sec-websocket-protocol'];

  if (!token) {
    ws.close(4001, 'Missing or invalid Authorization token');
    return;
  }

  const JWT_SECRET = process.env.JWT_SECRET;

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;
  } 
  catch (err) {
    ws.close(4002, 'Invalid token');
    return;
  }

  // do something when user is gone
  ws.on('close', () => {
    handler.userDisconnectHandler(req, wss);
  });
});

// WebSocket server need to be accessible in handlers
app.locals.wss = wss;

app.post("/api/registerUser", handler.registerUserHandler);
app.post("/api/loginUser", handler.loginUserHandler);
app.post("/api/createLobby", handler.authHandler, handler.createLobbyHandler);
app.post("/api/searchLobbys", handler.authHandler, handler.searchLobbysHandler); 
app.get("/api/playerCount", handler.authHandler, handler.playerCountHandler);
app.post("/api/playerNames", handler.authHandler, handler.playerNameHandler);
app.post("/api/joinLobby", handler.authHandler, handler.joinLobbyHandler);
app.delete("/api/leaveLobby", handler.authHandler, handler.leaveLobbyHandler);
app.get("/api/chat/history", handler.authHandler, handler.chatHistoryHandler);
app.post("/api/chat/send", handler.authHandler, handler.chatSendMessageHandler); 
app.post("/api/checkOwnership", handler.authHandler, handler.checkOwnership, (req, res) => {res.send(200)});
app.post("/api/startGame", handler.authHandler, handler.checkOwnership, handler.startGameHandler);
app.post("/api/ballMoved", handler.authHandler, handler.ballMovedHandler);
app.post("/api/goalReached", handler.authHandler, handler.goalReachedHandler);
app.post("/api/setOptions", handler.authHandler, handler.checkOwnership, handler.setGameOptions);
app.post("/api/getOptions", handler.authHandler, handler.getGameOptions);

app.listen(
  PORT,
  () => console.log(`Backend running on http://localhost:${PORT}`)
);