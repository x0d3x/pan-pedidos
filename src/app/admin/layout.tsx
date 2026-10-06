import { getSession } from '@/lib/auth';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import { LogOut } from 'lucide-react';
import { logout } from '@/app/actions/auth';

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await getSession();

  if (!user || user.role !== 'ADMIN') {
    redirect('/');
  }

  return (
    <div className="min-h-screen bg-neutral-100 flex flex-col">
      <header className="bg-neutral-900 text-white shadow-md sticky top-0 z-20">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="flex justify-between items-center mb-4">
            <div>
              <h1 className="text-xl font-black tracking-tight text-orange-500">PanPedidos</h1>
              <span className="text-sm text-neutral-400">Panel Admin</span>
            </div>
            
            <form action={logout}>
              <button 
                type="submit" 
                className="flex items-center gap-2 text-sm font-bold text-neutral-400 hover:text-white transition-colors"
              >
                Salir <LogOut className="w-4 h-4" />
              </button>
            </form>
          </div>
          <nav className="flex gap-2 overflow-x-auto pb-2">
            <Link href="/admin" className="px-4 py-2 bg-neutral-800 hover:bg-neutral-700 rounded-lg font-medium whitespace-nowrap transition-colors">
              📦 Producción
            </Link>
            <Link href="/admin/productos" className="px-4 py-2 bg-neutral-800 hover:bg-neutral-700 rounded-lg font-medium whitespace-nowrap transition-colors">
              🍞 Catálogo
            </Link>
            <Link href="/admin/clientes" className="px-4 py-2 bg-neutral-800 hover:bg-neutral-700 rounded-lg font-medium whitespace-nowrap transition-colors">
              👥 Clientes
            </Link>
          </nav>
        </div>
      </header>
      
      <div className="flex-1">
        {children}
      </div>
    </div>
  );
}
