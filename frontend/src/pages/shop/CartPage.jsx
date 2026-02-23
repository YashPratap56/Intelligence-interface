import { useEffect, useState } from 'react';
import { api } from '../../api/client';

export const CartPage = () => {
  const [cart, setCart] = useState({ items: [] });

  useEffect(() => {
    api.get('/cart').then((res) => setCart(res.data));
  }, []);

  const checkout = async () => {
    const { data } = await api.post('/orders', {
      shippingAddress: { line1: 'Demo street', city: 'Bengaluru', state: 'KA', zip: '560001', country: 'India' }
    });

    const options = {
      key: import.meta.env.VITE_RAZORPAY_KEY_ID,
      amount: data.razorpay.amount,
      currency: data.razorpay.currency,
      order_id: data.razorpay.id,
      name: 'MERN Shop',
      handler: async (response) => {
        await api.post('/orders/verify-payment', {
          orderId: data.order._id,
          ...response,
          signature: response.razorpay_signature
        });
        alert('Payment successful');
      }
    };

    const razorpay = new window.Razorpay(options);
    razorpay.open();
  };

  return (
    <div className="max-w-4xl mx-auto p-4">
      <div className="card space-y-2">
        {cart.items?.map(({ product, qty }) => (
          <div key={product._id} className="flex justify-between">
            <span>{product.name} x {qty}</span>
            <span>₹{product.price * qty}</span>
          </div>
        ))}
        <button className="btn" onClick={checkout}>Pay with Razorpay</button>
      </div>
    </div>
  );
};
