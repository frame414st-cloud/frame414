
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const AdminLogin: React.FC = () => {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === '0216') {
      sessionStorage.setItem('isAdminAuthenticated', 'true');
      navigate('/admin/dashboard');
    } else {
      setError('Invalid password. Access denied.');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-6">
      <div className="max-w-md w-full glass-card p-12 text-center">
        <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center text-xl font-bold mx-auto mb-8">
          ADM
        </div>
        <h2 className="text-3xl font-bold mb-2 tracking-tight">Admin Access</h2>
        <p className="text-gray-500 mb-8 text-sm uppercase tracking-widest">Portfolio Management System</p>
        
        <form onSubmit={handleLogin} className="space-y-4">
          <div className="relative">
            <input 
              type="password" 
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setError('');
              }}
              placeholder="Enter Password"
              className="w-full bg-white/5 border border-white/10 px-4 py-4 focus:outline-none focus:border-blue-500 transition-all text-center text-xl tracking-[0.5em] font-mono text-white placeholder:tracking-normal placeholder:text-gray-600"
            />
          </div>
          {error && <p className="text-red-500 text-xs mt-2 font-medium">{error}</p>}
          <button className="w-full py-4 bg-white text-black font-bold uppercase tracking-widest mt-4 hover:bg-blue-600 hover:text-white transition-all duration-300 shadow-lg shadow-white/5">
            Unlock Portal
          </button>
        </form>
        
        <div className="mt-8 pt-8 border-t border-white/5">
          <button 
            onClick={() => navigate('/')}
            className="text-xs text-gray-500 hover:text-white transition-colors uppercase tracking-widest"
          >
            Back to Site
          </button>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;
