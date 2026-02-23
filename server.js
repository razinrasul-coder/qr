const express = require("express");
const http = require("http");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static("public"));

const participants = [
  { id: 1, name: "Участник 1", group: 1, active: false },
  { id: 2, name: "Участник 2", group: 1, active: false },
  { id: 3, name: "Участник 3", group: 1, active: false },
  { id: 4, name: "Участник 4", group: 1, active: false },
  { id: 5, name: "Участник 5", group: 1, active: false },
  { id: 6, name: "Участник 6", group: 1, active: false },

  { id: 7, name: "Участник 7", group: 2, active: false },
  { id: 8, name: "Участник 8", group: 2, active: false },
  { id: 9, name: "Участник 9", group: 2, active: false },
  { id: 10, name: "Участник 10", group: 2, active: false },
  { id: 11, name: "Участник 11", group: 2, active: false },
  { id: 12, name: "Участник 12", group: 2, active: false },

  { id: 13, name: "Участник 13", group: 3, active: false },
  { id: 14, name: "Участник 14", group: 3, active: false },
  { id: 15, name: "Участник 15", group: 3, active: false },
  { id: 16, name: "Участник 16", group: 3, active: false },
  { id: 17, name: "Участник 17", group: 3, active: false },
  { id: 18, name: "Участник 18", group: 3, active: false }
];

app.get("/scan", (req, res) => {
  const id = Number(req.query.id);
  const p = participants.find(u => u.id === id);

  if (!p) return res.send("❌ Не найден");
  if (p.active) return res.send("❌ Уже активирован");

  p.active = true;
  io.emit("activated", p);

  res.send("✅ Активирован");
});

io.on("connection", socket => {
  socket.emit("init", participants);
});

server.listen(process.env.PORT || 3000, () => {
  console.log("SERVER STARTED");
});