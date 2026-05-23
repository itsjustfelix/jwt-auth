require("dotenv").config();

// Corregir error de DNS en Node.js para conectar con MongoDB Atlas
const dns = require("node:dns");
dns.setServers(["8.8.8.8", "1.1.1.1"]);

const express = require("express");
const connectDB = require("./config/db");
const authRoutes = require("./routes/auth");
const app = express();

connectDB();
app.use(express.json());

app.get("/", (req, res) => {
  res.send("JWT Auth API running");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
app.use("/api/auth", authRoutes);
