import express from "express";
import * as handler from "./handler/handlerCollection.js";
import { config } from "./config.js";

const PORT = config.port;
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
app.post("/api/createLobby", handler.authHandler, handler.createLobbyHandler); // handler.authHandler
app.post("/api/searchLobbys", handler.authHandler, handler.searchLobbysHandler); // handler.authHandler
app.get("/api/playerCount", handler.authHandler, handler.playerCountHandler); // handler.authHandler

app.listen(
  PORT,
  () => console.log(`Backend running on http://localhost:${PORT}`)
);