import { getSession } from '@/lib/auth';
import { redirect } from 'next/navigation';
import { getDb } from '@/lib/db';
import OrderForm from '@/components/customer/OrderForm';
import { LogOut } from 'lucide-react';
import { logout } from '@/app/actions/auth';

export default async function PedidosPage() {
  const user = await getSession();

  if (!user || user.role !== 'CUSTOMER' || !user.customer) {
    redirect('/');
  }

  const db = await getDb();

  const customerProducts = await db.customerProduct.findMany({
    where: { customerId: user.customer.id },
    include: { product: true },
    orderBy: { product: { displayOrder: 'asc' } }
  });

  const products = customerProducts.map(cp => cp.product).filter(p => p.isActive);

  const lastOrder = await db.order.findFirst({
    where: { customerId: user.customer.id },
    orderBy: { createdAt: 'desc' },
    include: { items: true }
  });

  return (
    <div className="min-h-screen bg-neutral-50 pb-24">
      <header className="bg-orange-500 text-white p-4 shadow-md sticky top-0 z-10">
        <div className="max-w-2xl mx-auto flex justify-between items-center">
          <div>
            <p className="text-orange-100 text-sm font-medium">Hola,</p>
            <h1 className="text-2xl font-black">{user.customer.businessName}</h1>
          </div>
          <form action={logout}>
            <button
              type="submit"
              className="flex items-center gap-2 text-sm font-bold text-orange-200 hover:text-white transition-colors bg-orange-600/50 hover:bg-orange-600 px-3 py-1.5 rounded-lg"
            >
              Salir <LogOut className="w-4 h-4" />
            </button>
          </form>
        </div>
      </header>

      <main className="max-w-2xl mx-auto p-4 mt-4">
        <OrderForm
          products={products}
          lastOrder={lastOrder}
          customerId={user.customer.id}
        />
      </main>
    </div>
  );
}
