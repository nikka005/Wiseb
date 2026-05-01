import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { login } from '../lib/api';
import { Lock, User, Loader2 } from 'lucide-react';

export default function AdminLogin() {
  const navigate = useNavigate();
  const [username, setUsername] = useState('admin');
  const [password, setPassword] = useState('');
  const [err, setErr] = useState(null);
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErr(null);
    try {
      const data = await login(username, password);
      localStorage.setItem('wise_admin_token', data.access_token);
      navigate('/admin');
    } catch (e) {
      setErr(e?.response?.data?.detail || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0f1116] flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-[#161922] border border-[#262a36] rounded-2xl p-8 shadow-xl">
        <h1 className="text-2xl font-bold text-white mb-1">Admin Panel</h1>
        <p className="text-sm text-[#9aa0aa] mb-6">Sign in to manage your Wise dashboard</p>
        <form onSubmit={submit} className="space-y-4">
          <div>
            <label className="text-xs text-[#9aa0aa] font-medium">Username</label>
            <div className="mt-1 flex items-center gap-2 bg-[#0f1116] border border-[#2a2f3c] rounded-lg px-3 py-2.5 focus-within:border-[#7c83ff]">
              <User className="w-4 h-4 text-[#6b7280]" />
              <input
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="flex-1 bg-transparent outline-none text-white text-sm"
                placeholder="admin"
                autoFocus
              />
            </div>
          </div>
          <div>
            <label className="text-xs text-[#9aa0aa] font-medium">Password</label>
            <div className="mt-1 flex items-center gap-2 bg-[#0f1116] border border-[#2a2f3c] rounded-lg px-3 py-2.5 focus-within:border-[#7c83ff]">
              <Lock className="w-4 h-4 text-[#6b7280]" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="flex-1 bg-transparent outline-none text-white text-sm"
                placeholder="••••••••"
              />
            </div>
          </div>
          {err && <p className="text-sm text-[#ef4444]">{err}</p>}
          <button
            type="submit"
            disabled={loading}
            className="w-full inline-flex items-center justify-center gap-2 bg-[#7c83ff] hover:bg-[#6770e8] text-white font-semibold rounded-lg py-2.5 disabled:opacity-60 transition-colors"
          >
            {loading && <Loader2 className="w-4 h-4 animate-spin" />}
            Sign in
          </button>
        </form>
        <p className="text-xs text-[#6b7280] mt-6 text-center">
          Default credentials: <span className="text-[#9aa0aa]">admin / admin123</span>
        </p>
      </div>
    </div>
  );
}
