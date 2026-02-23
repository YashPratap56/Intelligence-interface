import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export const Navbar = () => {
  const { user, logout } = useAuth();

  return (
    <header className="bg-white shadow">
      <nav className="max-w-6xl mx-auto px-4 py-3 flex justify-between">
        <Link to="/" className="font-bold text-xl">MERN Shop</Link>
        <div className="flex gap-3 items-center">
          <Link to="/cart">Cart</Link>
          <Link to="/wishlist">Wishlist</Link>
          <Link to="/orders">Orders</Link>
          {user?.role === 'admin' && <Link to="/admin">Admin</Link>}
          {user ? (
            <button className="btn" onClick={logout}>Logout</button>
          ) : (
            <Link className="btn" to="/login">Login</Link>
          )}
        </div>
      </nav>
    </header>
  );
};
