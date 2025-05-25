import express from "express";
import cors from "cors";

import {registerUserHandler, loginUserHandler} from "./handler/handlerCollection.js";

const PORT = process.env.BACKEND_PORT;
const app = express();
app.use(express.json());

// this allows Cross-Origin Resource Sharing (CORS)
// it is needed if our frontend wants to load data from our backend api endpoints
app.use(
  cors({
    origin: "http://localhost:5173", // only allow this address to make api calls
    methods: "GET" // only allow GET requests
  })
);

// send back hello world json object
app.get("/hello", (req, res) => {
  res.send({
    msg:"Hello world"
  })
});

app.post("/registerUser", registerUserHandler);
app.post("/loginUser", loginUserHandler);

app.listen(
  PORT,
  () => console.log(`Running on http://localhost:${PORT}`)
);

// Experminet with custom databaase migration
import { testSel } from "./database/custom.js";
testSel();