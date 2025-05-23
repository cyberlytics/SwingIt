const express = require("express");
const mysql = require("mysql2")
const cors = require("cors")

const connection = mysql.createConnection({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME
})

connection.connect()

connection.query('SELECT 1 + 1 AS solution', (err, rows, fields) => {
  if (err) throw err

  console.log('The solution is: ', rows[0].solution)
})

connection.end()

const PORT = process.env.BACKEND_PORT;
const app = express()

// this allows Cross-Origin Resource Sharing (CORS)
// it is needed if our frontend wants to load data from our backend api endpoints
app.use(
  cors({
    origin: "http://localhost:5173", // only allow this address to make api calls
    methods: "GET" // only allow GET requests
  })
)

// send back hello world json object
app.get("/hello", (req, res) => {
  res.send({
    msg:"Hello world"
  })
})

app.listen(
  PORT,
  () => console.log(`Running on http://localhost:${PORT}`)
)

