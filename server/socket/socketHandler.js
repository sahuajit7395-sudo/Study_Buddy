module.exports = (io, socket) => {
  socket.on('join-user-room', (userId) => {
    socket.join(`user-${userId}`);
  });

  socket.on('join-group', (groupId) => {
    socket.join(`group-${groupId}`);
  });

  socket.on('leave-group', (groupId) => {
    socket.leave(`group-${groupId}`);
  });

  socket.on('group-message', ({ groupId, message, userId }) => {
    io.to(`group-${groupId}`).emit('group-message', { groupId, message, fromUser: { id: userId } });
  });

  socket.on('study-session-message', ({ sessionId, message, userId }) => {
    io.to(`session-${sessionId}`).emit('study-session-message', { sessionId, message, fromUser: { id: userId } });
  });
};





