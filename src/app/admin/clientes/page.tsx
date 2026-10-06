import { getDb } from '@/lib/db';
import { addCustomer } from '../actions';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';

export default async function ClientesPage() {
  const db = await getDb();
  const customers = await db.customer.findMany({
    orderBy: { businessName: 'asc' },
    include: {
      _count: { select: { products: true, orders: true } }
    }
  });

  return (
    <main className="max-w-4xl mx-auto p-4 space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-neutral-200 h-fit">
          <h3 className="font-bold text-lg mb-4 text-orange-600">Nuevo Cliente</h3>
          <form action={addCustomer} className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-neutral-700 mb-1">Nombre del Local / Negocio</label>
              <input type="text" name="businessName" required placeholder="Ej. Restaurante El Sol"
                className="w-full px-4 py-2 rounded-xl bg-neutral-50 border border-neutral-300 focus:ring-2 focus:ring-orange-500 outline-none" />
            </div>
            <div>
              <label className="block text-sm font-semibold text-neutral-700 mb-1">Número de Teléfono (Login)</label>
              <input type="tel" name="phone" required placeholder="Ej. 912345678"
                className="w-full px-4 py-2 rounded-xl bg-neutral-50 border border-neutral-300 focus:ring-2 focus:ring-orange-500 outline-none font-medium text-orange-700" />
              <p className="text-xs text-neutral-500 mt-1">Este número será el acceso del cliente.</p>
            </div>
            <div>
              <label className="block text-sm font-semibold text-neutral-700 mb-1">Nombre del Contacto (Opcional)</label>
              <input type="text" name="contactName" placeholder="Ej. Juan Pérez"
                className="w-full px-4 py-2 rounded-xl bg-neutral-50 border border-neutral-300 focus:ring-2 focus:ring-orange-500 outline-none" />
            </div>
            <button type="submit" className="w-full bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 rounded-xl transition-colors">
              Crear Cliente
            </button>
          </form>
        </div>

        <div className="md:col-span-2 bg-white rounded-2xl shadow-sm border border-neutral-200 overflow-hidden">
          <div className="bg-neutral-50 px-4 py-3 border-b font-bold text-neutral-700">
            {customers.length} Clientes Registrados
          </div>
          <div className="divide-y divide-neutral-100">
            {customers.map(c => (
              <Link key={c.id} href={`/admin/clientes/${c.id}`}
                className="p-4 flex justify-between items-center hover:bg-orange-50 transition-colors group block">
                <div>
                  <h4 className="font-bold text-neutral-800 text-lg group-hover:text-orange-600 transition-colors">{c.businessName}</h4>
                  <div className="text-sm text-neutral-500 flex gap-4 mt-1">
                    <span>📱 {c.phone}</span>
                    <span>🍞 {c._count.products} prod. asignados</span>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-neutral-400 group-hover:text-orange-500" />
              </Link>
            ))}
            {customers.length === 0 && (
              <div className="p-8 text-center text-neutral-500">No hay clientes registrados.</div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
