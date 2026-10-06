'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Loader2, Store, ShieldCheck } from 'lucide-react';

export default function LoginPage() {
  const [tab, setTab] = useState<'CUSTOMER' | 'ADMIN'>('CUSTOMER');
  const [phone, setPhone] = useState('');
  const [pin, setPin] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phone, pin: tab === 'ADMIN' ? pin : undefined }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Error al iniciar sesión');
      }

      router.push(data.redirect);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-neutral-50 flex flex-col justify-center items-center p-4">
      <div className="w-full max-w-sm bg-white rounded-2xl shadow-xl overflow-hidden border border-neutral-100">
        <div className="bg-orange-500 p-8 text-center">
          <h1 className="text-3xl font-black text-white tracking-tight">PanPedidos</h1>
          <p className="text-orange-100 mt-2 font-medium">Pedidos Rápidos</p>
        </div>
        
        <div className="p-6">
          <div className="flex bg-neutral-100 rounded-xl p-1 mb-6">
            <button
              onClick={() => { setTab('CUSTOMER'); setError(''); }}
              className={`flex-1 py-2 rounded-lg font-bold text-sm transition-all flex items-center justify-center gap-2 ${tab === 'CUSTOMER' ? 'bg-white shadow-sm text-neutral-900' : 'text-neutral-500 hover:text-neutral-700'}`}
            >
              <Store className="w-4 h-4" /> Soy Cliente
            </button>
            <button
              onClick={() => { setTab('ADMIN'); setError(''); }}
              className={`flex-1 py-2 rounded-lg font-bold text-sm transition-all flex items-center justify-center gap-2 ${tab === 'ADMIN' ? 'bg-white shadow-sm text-neutral-900' : 'text-neutral-500 hover:text-neutral-700'}`}
            >
              <ShieldCheck className="w-4 h-4" /> Fábrica
            </button>
          </div>

          {error && (
            <div className="bg-red-50 text-red-600 p-3 rounded-lg mb-6 text-sm text-center border border-red-100 font-medium">
              {error}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label className="block text-sm font-semibold text-neutral-700 mb-2">
                Número de Teléfono
              </label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-neutral-300 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-all text-lg text-neutral-900 placeholder:text-neutral-400"
                placeholder="Ej. 987654321"
                required
                disabled={loading}
              />
            </div>

            {tab === 'ADMIN' && (
              <div>
                <label className="block text-sm font-semibold text-neutral-700 mb-2">
                  PIN de Seguridad
                </label>
                <input
                  type="password"
                  inputMode="numeric"
                  value={pin}
                  onChange={(e) => setPin(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-neutral-300 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-all text-lg tracking-widest text-neutral-900 placeholder:text-neutral-400"
                  placeholder="****"
                  maxLength={4}
                  required={tab === 'ADMIN'}
                  disabled={loading}
                />
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-orange-500 hover:bg-orange-600 text-white font-bold py-4 rounded-xl transition-colors flex justify-center items-center text-lg mt-8 disabled:opacity-70 disabled:cursor-not-allowed shadow-md shadow-orange-500/30"
            >
              {loading ? <Loader2 className="w-6 h-6 animate-spin" /> : 'Entrar'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
