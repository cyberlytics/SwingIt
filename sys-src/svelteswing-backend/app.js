import express from "express";

import * as handlers from "./handler/handlerCollection.js";

const PORT = process.env.BACKEND_PORT;
const app = express();
app.use(express.json());

// send back hello world json object
app.get("/api/hello", (req, res) => {
  res.send({
    msg:"Hello world"
  })
});

//GET


//POST
app.post("/api/registerUser", handlers.registerUserHandler);
app.post("/api/loginUser", handlers.loginUserHandler);
app.post("/api/searchLobbys", handlers.searchLobbysHandler);

app.listen(
  PORT,
  () => console.log(`Backend running on http://localhost:${PORT}`)
);