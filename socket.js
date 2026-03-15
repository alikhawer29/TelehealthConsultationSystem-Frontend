// src/socket.js
import { io } from "socket.io-client";
const socket = io("https://custom-dev.onlinetestingserver.com:8066", {
    secure: true, // Ensure the connection is secure
    transports: ["websocket"], // Force WebSocket transport (optional but recommended)
});

export default socket;
