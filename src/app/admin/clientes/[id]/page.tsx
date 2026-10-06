import { getDb } from '@/lib/db';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, Store } from 'lucide-react';
import ProductAssigner from './ProductAssigner';

export default async function ClienteDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const db = await getDb();

  const customer = await db.customer.findUnique({
    where: { id },
    include: { products: true }
  });

  if (!customer) notFound();

  const allProducts = await db.product.findMany({ orderBy: { name: 'asc' } });
  const assignedProductIds = new Set(customer.products.map(cp => cp.productId));

  return (
    <main className="max-w-4xl mx-auto p-4 space-y-6">
      <div>
        <Link href="/admin/clientes" className="inline-flex items-center text-sm font-bold text-neutral-500 hover:text-orange-500 mb-4 transition-colors">
          <ArrowLeft className="w-4 h-4 mr-1" /> Volver a Clientes
        </Link>
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center text-orange-600">
            <Store className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-neutral-800">{customer.businessName}</h2>
            <p className="text-neutral-500 font-medium">📱 {customer.phone}</p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-neutral-200 overflow-hidden">
        <div className="bg-neutral-50 px-6 py-4 border-b border-neutral-200 flex justify-between items-center">
          <div>
            <h3 className="font-bold text-lg text-neutral-800">Catálogo Asignado</h3>
            <p className="text-sm text-neutral-500">Activa qué productos puede pedir este cliente.</p>
          </div>
          <div className="bg-orange-100 text-orange-700 px-3 py-1 rounded-lg font-bold text-sm">
            {assignedProductIds.size} / {allProducts.length} Activos
          </div>
        </div>
        <div className="divide-y divide-neutral-100 p-2">
          {allProducts.map(product => (
            <ProductAssigner
              key={product.id}
              customer={customer}
              product={product}
              initialIsAssigned={assignedProductIds.has(product.id)}
            />
          ))}
        </div>
      </div>
    </main>
  );
}
