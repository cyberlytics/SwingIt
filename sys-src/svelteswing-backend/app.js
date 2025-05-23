const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");
const crypto = require("crypto");

const connection = mysql.createConnection({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME
})

const PORT = 8080;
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

// register user
app.post("/registerUser", (req, res) => {

  const username = req.body.username;
  const password = req.body.password;

  // basic validation
  if (!username || typeof username !== "string" || username.trim() === "") {
    return res.status(400).json({ error: "Invalid or missing username." });
  }

  if (!password || typeof password !== "string" || password.trim() === "") {
    return res.status(400).json({ error: "Invalid or missing password." });
  }

  const hashedPassword = crypto.createHash("sha256")
                               .update(req.body.password)
                               .digest("base64");

  connection.query("INSERT INTO users (username, password) VALUES (?, ?)", [username, hashedPassword], (err, rows, fields) => {
    if (err) {
      return res.status(500).json({ message: "Cannot register user", error: err });
    }

    return res.status(200);
  });
});

app.listen(
  PORT,
  () => console.log(`Running on http://localhost:${PORT}`)
);
