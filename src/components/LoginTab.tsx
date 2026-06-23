import React, { useState } from 'react';
import { CheckCircle, Key, Loader2, LogIn, ShieldAlert, User } from 'lucide-react';
import { api } from '../api';

interface LoginTabProps {
  onLogin: (role: string) => void;
}

export default function LoginTab({ onLogin }: LoginTabProps) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (username.trim() === '' || password === '') {
      setError('Username dan password wajib diisi.');
      return;
    }

    setIsSubmitting(true);

    try {
      const admin = await api.loginAdmin({ username, password });
      setSuccess(true);
      setTimeout(() => {
        onLogin(admin.name);
      }, 500);
    } catch (error) {
      setError(error instanceof Error ? error.message : 'Login admin gagal. Coba lagi.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div id="login-tab" className="max-w-md mx-auto py-8 md:py-16 font-sans">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl overflow-hidden">
        {/* Header decoration */}
        <div className="bg-slate-900 px-6 py-8 text-white text-center relative overflow-hidden">
          {/* Decorative shapes */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-sky-600 rounded-full blur-2xl opacity-15" />
          
          <div className="w-12 h-12 bg-sky-500/10 rounded-full flex items-center justify-center mx-auto mb-3 border border-sky-500/20">
            <LogIn className="w-6 h-6 text-sky-400" />
          </div>
          
          <h2 className="text-xl font-display font-medium">Login Admin</h2>
          <p className="text-slate-400 text-xs mt-1">
            Gunakan akun admin untuk membuka konsol pengelolaan data SIKETAGI.
          </p>
        </div>

        {/* Credentials Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {error && (
            <div className="bg-rose-50 border border-rose-200 text-rose-800 p-3 rounded-lg text-2xs. flex items-start gap-2 animate-shake">
              <ShieldAlert className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          {success && (
            <div className="bg-sky-50 border border-sky-200 text-sky-900 p-3 rounded-lg text-2xs. flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-sky-600" />
              <span className="font-semibold">Otorisasi Berhasil! Memuat dasbor...</span>
            </div>
          )}

          <div className="space-y-1">
            <label className="text-3xs uppercase tracking-wider text-slate-400 font-semibold block font-mono">Nama Pengguna (Username)</label>
            <div className="relative">
              <input
                id="login-username"
                type="text"
                value={username}
                onChange={e => setUsername(e.target.value)}
                placeholder="Masukkan username..."
                autoComplete="username"
                disabled={isSubmitting || success}
                className="w-full text-xs pl-8 pr-3 py-2 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:border-sky-600 focus:ring-1 focus:ring-sky-600 bg-white dark:bg-slate-950 text-slate-800 dark:text-slate-100 disabled:opacity-60 transition-all duration-300"
              />
              <User className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5" />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-3xs uppercase tracking-wider text-slate-400 font-semibold block font-mono">Kata Sandi (Password)</label>
            <div className="relative">
              <input
                id="login-password"
                type="password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="Masukkan password..."
                autoComplete="current-password"
                disabled={isSubmitting || success}
                className="w-full text-xs pl-8 pr-3 py-2 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:border-sky-600 focus:ring-1 focus:ring-sky-600 bg-white dark:bg-slate-950 text-slate-800 dark:text-slate-100 disabled:opacity-60 transition-all duration-300"
              />
              <Key className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5" />
            </div>
          </div>

          <button
            id="login-submit"
            type="submit"
            disabled={isSubmitting || success}
            className="w-full py-2 bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs rounded-lg transition-all duration-300 shadow-sm disabled:opacity-50 cursor-pointer inline-flex items-center justify-center gap-2"
          >
            {isSubmitting && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
            {isSubmitting ? 'Memeriksa akses...' : 'Masuk ke Admin'}
          </button>
        </form>
      </div>
    </div>
  );
}
