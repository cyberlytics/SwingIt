import express from "express";
import * as handlerCollection from "./handler/handlerCollection.js";

const PORT = process.env.BACKEND_PORT;
const app = express();
app.use(express.json());

// send back hello world json object
app.get("/api/hello", (req, res) => {
  res.send({
    msg:"Hello world"
  })
});

app.post("/api/registerUser", handlerCollection.registerUserHandler);
app.post("/api/loginUser", handlerCollection.loginUserHandler);
app.post("/api/createLobby", handlerCollection.createLobbyHandler);

app.listen(
  PORT,
  () => console.log(`Running on http://localhost:${PORT}`)
);