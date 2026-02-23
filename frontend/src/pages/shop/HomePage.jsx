import { useEffect, useState } from 'react';
import { api } from '../../api/client';

export const HomePage = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    api.get('/products').then((res) => setProducts(res.data));
  }, []);

  return (
    <div className="max-w-6xl mx-auto p-4 grid md:grid-cols-3 gap-4">
      {products.map((product) => (
        <article key={product._id} className="card">
          {product.imageUrl && <img src={product.imageUrl} alt={product.name} className="w-full h-48 object-cover rounded" />}
          <h3 className="text-lg font-semibold mt-2">{product.name}</h3>
          <p className="text-sm text-slate-600">{product.description}</p>
          <p className="font-bold mt-2">₹{product.price}</p>
        </article>
      ))}
    </div>
  );
};
