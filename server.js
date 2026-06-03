const express = require('express');
const http = require('http');
const path = require('path');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

const PORT = process.env.PORT || 3000;

// Serve arquivos estáticos (index.html, home.html, etc.)
app.use(express.static(path.join(__dirname)));

// Usuários conectados: socketId -> username
const users = new Map();

function broadcastUserList() {
  const list = Array.from(users.values());
  io.emit('user list', list);
}

io.on('connection', (socket) => {
  console.log('Novo socket conectado:', socket.id);

  socket.on('join', (username) => {
    if (!username) return;
    users.set(socket.id, username);
    console.log(`${username} entrou (${socket.id})`);
    socket.broadcast.emit('user joined', username);
    broadcastUserList();
  });

  socket.on('chat message', (data) => {
    console.log('Mensagem recebida do cliente', socket.id, data);
    const time = new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
    const payload = { username: data.username, message: data.message, time };
    console.log('Reenviando payload para todos:', payload);
    io.emit('chat message', payload);
  });

  socket.on('typing', (username) => {
    socket.broadcast.emit('typing', username);
  });

  socket.on('stop typing', () => {
    socket.broadcast.emit('stop typing');
  });

  socket.on('disconnect', () => {
    const username = users.get(socket.id);
    if (username) {
      users.delete(socket.id);
      socket.broadcast.emit('user left', username);
      broadcastUserList();
      console.log(`${username} saiu (${socket.id})`);
    } else {
      console.log('Socket desconectado:', socket.id);
    }
  });
});

server.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
