const cors = require("cors");
const express = require("express");

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.json());
const postRoutes = require("./routes/postRoutes");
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
app.use("/posts", postRoutes);
app.get("/", (req, res) => {
  res.send("🚀 ConnectHub Backend is Running...");
});





module.exports = app;