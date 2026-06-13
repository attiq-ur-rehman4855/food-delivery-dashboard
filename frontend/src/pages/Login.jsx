import { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { setToken, setUser } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('http://localhost:5000/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (res.ok) {
        localStorage.setItem('token', data.token);
        localStorage.setItem('user', JSON.stringify(data.user));
        setToken(data.token);
        setUser(data.user);
        navigate('/dashboard');
      } else {
        alert(data.msg);
      }
    } catch (err) { console.error(err); }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form onSubmit={handleLogin} className="bg-white p-8 rounded-lg shadow-md w-96">
        <h2 className="text-2xl font-bold mb-6 text-center text-orange-500">Welcome Back!</h2>
        <input type="email" placeholder="Email" className="w-full p-2 mb-4 border rounded" 
          onChange={(e) => setEmail(e.target.value)} required />
        <input type="password" placeholder="Password" className="w-full p-2 mb-4 border rounded" 
          onChange={(e) => setPassword(e.target.value)} required />
        <button className="w-full bg-orange-500 text-white py-2 rounded hover:bg-orange-600 transition">Login</button>
        <p className="mt-4 text-center text-sm">Don't have an account? <Link to="/register" className="text-orange-500">Register</Link></p>
      </form>
    </div>
  );
};

export default Login;