const express = require('express');
const http = require('http');
const path = require('path');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static(path.join(__dirname, 'renderer')));

const users = {};

io.on('connection', (socket) => {
  console.log('Um usuário conectou');

  socket.on('join', (username) => {
    users[socket.id] = username;
    socket.broadcast.emit('user joined', username);
    io.emit('user list', Object.values(users));
    console.log(`${username} entrou no chat`);
  });

  socket.on('chat message', (data) => {
    io.emit('chat message', {
      username: data.username,
      message: data.message,
      time: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })
    });
  });

  socket.on('typing', (username) => {
    socket.broadcast.emit('typing', username);
  });

  socket.on('stop typing', () => {
    socket.broadcast.emit('stop typing');
  });

  socket.on('disconnect', () => {
    const username = users[socket.id];
    if (username) {
      delete users[socket.id];
      socket.broadcast.emit('user left', username);
      io.emit('user list', Object.values(users));
      console.log(`${username} saiu do chat`);
    }
  });
});

const PORT = 3000;
server.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
