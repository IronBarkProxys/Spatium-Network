const express = require('express');
const http = require('http');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
    cors: {
        origin: "*",           // Allow all for easy testing. Change to your domain in production
        methods: ["GET", "POST"]
    }
});

let onlineCount = 0;

io.on('connection', (socket) => {
    onlineCount++;
    console.log(`User connected. Online now: ${onlineCount}`);

    // Send current count to everyone
    io.emit('online-count', onlineCount);

    socket.on('disconnect', () => {
        onlineCount = Math.max(0, onlineCount - 1);
        console.log(`User disconnected. Online now: ${onlineCount}`);
        io.emit('online-count', onlineCount);
    });
});

// Optional REST endpoint
app.get('/api/online', (req, res) => {
    res.json({ online: onlineCount });
});

const PORT = process.env.PORT || 3001;
server.listen(PORT, () => {
    console.log(`Spatium Live Backend running on http://localhost:${PORT}`);
});
