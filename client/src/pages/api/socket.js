import { Server } from "socket.io";

let io;

export default function handler(req, res) {
  if (!res.socket.server.io) {
    console.log("Starting Socket.io server...");
    io = new Server(res.socket.server, {
      path: "/api/socket",
      addTrailingSlash: false,
    });
    res.socket.server.io = io;

    io.on("connection", (socket) => {
      console.log("User connected:", socket.id);

      socket.on("cursorMove", (data) => {
        socket.broadcast.emit("cursorMove", data);
      });

      socket.on("disconnect", () => {
        console.log("User disconnected:", socket.id);
        socket.broadcast.emit("userDisconnected", socket.id);
      });
    });
  }
  res.end();
}

