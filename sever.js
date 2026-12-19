const express = require('express');
const http = require('http');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static('public'));

io.on('connection', (socket) => {
  console.log('玩家连上：', socket.id);

  socket.on('disconnect', () => {
    console.log('玩家离开：', socket.id);
  });

  // 这里后面再加下棋、聊天、摆棋的消息转发
});

const PORT = 3000;
server.listen(PORT, () => {
  console.log(`服务跑起来了，访问 http://localhost:${PORT}`);
});
