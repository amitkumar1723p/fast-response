import { io } from "socket.io-client";

const BASE_URL = "https://16c948750831.ngrok-free.app";

let socket = null;

export const getSocket = () => {
  if (!socket) {
    socket = io(BASE_URL, {
      transports: ["websocket"],
      reconnection: true,
      reconnectionAttempts: 10,
      reconnectionDelay: 1000,
    });

    socket.on("connect", () => {
      console.log("✅ socket connected:", socket.id);
    });

    socket.on("disconnect", () => {
      console.log("❌ socket disconnected");
    });

    socket.on("connect_error", (err) => {
      console.log("❌ socket error:", err.message);
    });
  }

  return socket;
};

export const disconnectSocket = () => {
  if (socket) {
    socket.disconnect();
    socket = null;
  }
};
