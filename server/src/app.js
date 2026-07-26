const express = require("express");

const app = express();

const posts = [
  {
    id: 1,
    username: "Deepak",
    content: "Learning Express 🚀",
    likes: 15,
  },
  {
    id: 2,
    username: "Rahul",
    content: "Hello ConnectHub!",
    likes: 7,
  },
];

app.get("/", (req, res) => {
  res.send("🚀 ConnectHub Backend is Running...");
});

app.get("/posts", (req, res) => {
  res.json(posts);
});

module.exports = app;