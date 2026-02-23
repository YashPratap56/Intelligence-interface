import { Navigate, Route, Routes } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { useAuth } from './context/AuthContext';
import { HomePage } from './pages/shop/HomePage';
import { LoginPage } from './pages/LoginPage';
import { CartPage } from './pages/shop/CartPage';
import { WishlistPage } from './pages/shop/WishlistPage';
import { OrdersPage } from './pages/shop/OrdersPage';
import { AdminDashboardPage } from './pages/admin/AdminDashboardPage';

const Protected = ({ children, adminOnly = false }) => {
  const { token, user } = useAuth();
  if (!token) return <Navigate to="/login" replace />;
  if (adminOnly && user?.role !== 'admin') return <Navigate to="/" replace />;
  return children;
};

export default function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/cart" element={<Protected><CartPage /></Protected>} />
        <Route path="/wishlist" element={<Protected><WishlistPage /></Protected>} />
        <Route path="/orders" element={<Protected><OrdersPage /></Protected>} />
        <Route path="/admin" element={<Protected adminOnly><AdminDashboardPage /></Protected>} />
      </Routes>
    </>
  );
}
