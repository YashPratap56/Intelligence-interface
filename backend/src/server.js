import http from 'http';
import dotenv from 'dotenv';
import { Server } from 'socket.io';
import { connectDB } from './config/db.js';
import { createApp } from './app.js';
import { registerOrderSockets } from './sockets/orderSocket.js';

dotenv.config();
await connectDB();

const port = process.env.PORT || 5000;
const httpServer = http.createServer();
const io = new Server(httpServer, { cors: { origin: process.env.FRONTEND_URL } });
registerOrderSockets(io);

const app = createApp(io);
httpServer.removeAllListeners('request');
httpServer.on('request', app);

httpServer.listen(port, () => console.log(`API listening on ${port}`));
