const cors = require("cors");
const express = require("express");

const app = express();

app.use(cors());
app.use(express.json());

const postRoutes = require("./routes/postRoutes");
const authRoutes = require("./routes/authRoutes");

app.use("/posts", postRoutes);
app.use("/auth", authRoutes);

app.get("/", (req, res) => {
  res.send("🚀 ConnectHub Backend is Running...");
});

module.exports = app;