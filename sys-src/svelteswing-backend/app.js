import express from "express";
import * as handler from "./handler/handlerCollection.js";

const PORT = process.env.BACKEND_PORT;
const app = express();
app.use(express.json());

// send back hello world json object
app.get("/api/hello", (req, res) => {
  res.send({
    msg:"Hello world"
  })
});

app.post("/api/registerUser", handler.registerUserHandler);
app.post("/api/loginUser", handler.loginUserHandler);
app.post("/api/createLobby", handler.authHandler, handler.createLobbyHandler);
app.post("/api/searchLobbys", handler.authHandler, handler.searchLobbysHandler); 
app.get("/api/playerCount", handler.authHandler, handler.playerCountHandler);
app.post("/api/playerNames", handler.authHandler, handler.playerNameHandler);
app.post("/api/joinLobby", handler.authHandler, handler.joinLobbyHandler);
app.delete("/api/leaveLobby", handler.authHandler, handler.leaveLobbyHandler);
app.get("/api/chat/history", handler.authHandler, handler.chatHistoryHandler);

app.listen(
  PORT,
  () => console.log(`Backend running on http://localhost:${PORT}`)
);