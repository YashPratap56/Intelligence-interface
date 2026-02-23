import { useEffect, useState } from 'react';
import { api } from '../../api/client';

export const WishlistPage = () => {
  const [wishlist, setWishlist] = useState([]);

  useEffect(() => {
    api.get('/wishlist').then((res) => setWishlist(res.data));
  }, []);

  return (
    <div className="max-w-4xl mx-auto p-4 grid md:grid-cols-2 gap-4">
      {wishlist.map((item) => (
        <div key={item._id} className="card">
          <h3 className="font-semibold">{item.name}</h3>
          <p>₹{item.price}</p>
        </div>
      ))}
    </div>
  );
};
