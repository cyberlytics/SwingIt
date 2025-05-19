const express = require("express");
const mysql = require("mysql")

const PORT = 8080;

const app = express()

app.listen(
  PORT,
  () => console.log(`Running on http://localhost:${PORT}`)
)

app.get("/", (req, res) => {
  res.send("Hello World")
})
