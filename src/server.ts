import express from "express";
import cors from "cors";
import { createServer } from "http";
import { Server } from "socket.io";

import { errorHandler } from "./middlewares/errorHandler.js";
// import { clerkMiddleware } from "@clerk/express";
import apiRouter from "./routes/index.js";
import { logger } from "./config/logger.js";

const PORT = 3000;

const app = express();
const httpServer = createServer(app);
const io = new Server(httpServer, {
  cors: { origin: "http://localhost:3001" },
});

// middlewares do express
app.use(express.json());
app.use(cors());

// disponibiliza o io
app.set("io", io);

// rotas da API
app.use("/api/", apiRouter);

// app.use(clerkMiddleware());

// middleware de erros (sempre o último)
app.use(errorHandler);

io.on("connection", (socket) => {
  logger.info(`Cliente conectado: ${socket.id}`);

  socket.on("join_match", (matchId) => {
    logger.info(`Cliente ${socket.id} entrando na sala da partida ${matchId}`);
    socket.join(matchId); // Coloca o socket em uma "sala"
  });
});

httpServer.listen(PORT, () => {
  logger.info(`Servidor HTTP e WebSocket rodando na porta ${PORT}`);
});
