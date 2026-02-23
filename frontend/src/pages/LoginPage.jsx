import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    await login({ email, password });
    navigate('/');
  };

  return (
    <form onSubmit={submit} className="max-w-md card mx-auto mt-8 space-y-3">
      <h1 className="text-2xl font-bold">Login</h1>
      <input className="input" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
      <input className="input" placeholder="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
      <button className="btn w-full">Login</button>
      <a className="btn block text-center" href={`${import.meta.env.VITE_API_URL || 'http://localhost:5000/api'}/auth/google`}>
        Continue with Google
      </a>
    </form>
  );
};
