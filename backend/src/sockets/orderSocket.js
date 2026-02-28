export const registerOrderSockets = (io) => {
  io.on('connection', (socket) => {
    socket.on('join-order', (orderId) => socket.join(`order:${orderId}`));
  });
};

export const emitOrderUpdate = (io, orderId, payload) => {
  io.to(`order:${orderId}`).emit('order-updated', payload);
};
