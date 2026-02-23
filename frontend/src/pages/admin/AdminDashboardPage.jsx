import { useEffect, useState } from 'react';
import { api } from '../../api/client';

export const AdminDashboardPage = () => {
  const [overview, setOverview] = useState(null);
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    api.get('/admin/overview').then((res) => setOverview(res.data));
    api.get('/orders').then((res) => setOrders(res.data));
  }, []);

  const updateStatus = async (id, status) => {
    const { data } = await api.patch(`/orders/${id}/status`, { status });
    setOrders((prev) => prev.map((order) => (order._id === id ? data : order)));
  };

  if (!overview) return null;

  return (
    <div className="max-w-6xl mx-auto p-4 space-y-4">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {Object.entries(overview).map(([k, v]) => (
          <div key={k} className="card"><p className="text-sm">{k}</p><p className="text-2xl font-bold">{v}</p></div>
        ))}
      </div>
      <div className="card space-y-2">
        {orders.map((order) => (
          <div key={order._id} className="border-b pb-2">
            <p>{order.user?.email} - ₹{order.totalAmount}</p>
            <select value={order.status} onChange={(e) => updateStatus(order._id, e.target.value)}>
              {['pending', 'paid', 'processing', 'shipped', 'delivered', 'cancelled'].map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>
        ))}
      </div>
    </div>
  );
};
