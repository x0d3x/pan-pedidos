import { getDb } from '@/lib/db';
import { addProduct } from '../actions';

export default async function ProductosPage() {
  const db = await getDb();
  const products = await db.product.findMany({ orderBy: { name: 'asc' } });

  return (
    <main className="max-w-4xl mx-auto p-4 space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-neutral-200 h-fit">
          <h3 className="font-bold text-lg mb-4 text-orange-600">Nuevo Producto</h3>
          <form action={addProduct} className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-neutral-700 mb-1">Nombre del Pan</label>
              <input type="text" name="name" required placeholder="Ej. Pan Amasado"
                className="w-full px-4 py-2 rounded-xl bg-neutral-50 border border-neutral-300 focus:ring-2 focus:ring-orange-500 outline-none" />
            </div>
            <div>
              <label className="block text-sm font-semibold text-neutral-700 mb-1">Unidad de Medida</label>
              <select name="unitType"
                className="w-full px-4 py-2 rounded-xl bg-neutral-50 border border-neutral-300 focus:ring-2 focus:ring-orange-500 outline-none">
                <option value="unidad">Unidades</option>
                <option value="kilo">Kilos</option>
                <option value="bolsa">Bolsas</option>
              </select>
            </div>
            <button type="submit" className="w-full bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 rounded-xl transition-colors">
              Agregar Producto
            </button>
          </form>
        </div>

        <div className="md:col-span-2 bg-white rounded-2xl shadow-sm border border-neutral-200 overflow-hidden">
          <div className="bg-neutral-50 px-4 py-3 border-b font-bold text-neutral-700">
            Catálogo Completo ({products.length} productos)
          </div>
          <div className="divide-y divide-neutral-100">
            {products.map(p => (
              <div key={p.id} className="p-4 flex justify-between items-center hover:bg-neutral-50">
                <div>
                  <h4 className="font-bold text-neutral-800">{p.name}</h4>
                  <p className="text-sm text-neutral-500">Por {p.unitType}</p>
                </div>
                <div className="px-3 py-1 bg-green-100 text-green-700 rounded-lg text-sm font-semibold">Activo</div>
              </div>
            ))}
            {products.length === 0 && (
              <div className="p-8 text-center text-neutral-500">No hay productos en el catálogo.</div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
