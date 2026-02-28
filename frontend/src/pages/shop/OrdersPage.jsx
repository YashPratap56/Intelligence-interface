import { useEffect, useState } from 'react';
import { api } from '../../api/client';
import { useSocket } from '../../context/SocketContext';

export const OrdersPage = () => {
  const [orders, setOrders] = useState([]);
  const { socket } = useSocket();

  useEffect(() => {
    api.get('/orders/my').then((res) => setOrders(res.data));
  }, []);

  useEffect(() => {
    if (!socket) return;
    orders.forEach((order) => socket.emit('join-order', order._id));
    socket.on('order-updated', ({ orderId, status }) => {
      setOrders((prev) => prev.map((order) => (order._id === orderId ? { ...order, status } : order)));
    });
    return () => socket.off('order-updated');
  }, [socket, orders]);

  return (
    <div className="max-w-4xl mx-auto p-4 space-y-3">
      {orders.map((order) => (
        <div key={order._id} className="card">
          <p className="font-semibold">Order #{order._id}</p>
          <p>Status: {order.status}</p>
          <p>Total: ₹{order.totalAmount}</p>
        </div>
      ))}
    </div>
  );
};
