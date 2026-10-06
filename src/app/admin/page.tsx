import { getSession } from '@/lib/auth';
import { redirect } from 'next/navigation';
import { getDb } from '@/lib/db';
import { addDays, format, startOfDay, endOfDay } from 'date-fns';
import { es } from 'date-fns/locale';

export default async function AdminDashboardPage({
  searchParams,
}: {
  searchParams: Promise<{ date?: string }>;
}) {
  const user = await getSession();

  if (!user || user.role !== 'ADMIN') {
    redirect('/');
  }

  const { date } = await searchParams;
  const targetDateStr = date;
  const targetDate = targetDateStr
    ? new Date(`${targetDateStr}T00:00:00`)
    : addDays(new Date(), 1);

  const start = startOfDay(targetDate);
  const end = endOfDay(targetDate);

  const db = await getDb();

  const orders = await db.order.findMany({
    where: {
      targetDeliveryDate: { gte: start, lte: end },
      status: { not: 'CANCELADO' }
    },
    include: {
      customer: true,
      items: { include: { product: true } }
    }
  });

  const consolidation: Record<string, { product: any; total: number; breakdown: any[] }> = {};

  orders.forEach(order => {
    order.items.forEach(item => {
      const pId = item.productId;
      if (!consolidation[pId]) {
        consolidation[pId] = { product: item.product, total: 0, breakdown: [] };
      }
      consolidation[pId].total += item.quantity;
      consolidation[pId].breakdown.push({ customer: order.customer.businessName, quantity: item.quantity });
    });
  });

  const consolidatedList = Object.values(consolidation).sort((a, b) => b.total - a.total);

  return (
    <main className="max-w-4xl mx-auto p-4 space-y-6">
      <div className="bg-white p-4 rounded-2xl shadow-sm border border-neutral-200">
        <form className="flex flex-col sm:flex-row gap-4 items-end sm:items-center">
          <div className="flex-1 w-full">
            <label className="block text-sm font-bold text-neutral-600 mb-1">Fecha de Producción</label>
            <input
              type="date"
              name="date"
              defaultValue={format(targetDate, 'yyyy-MM-dd')}
              className="w-full px-4 py-2 rounded-xl bg-neutral-50 border border-neutral-300 text-neutral-900 focus:ring-2 focus:ring-orange-500 outline-none"
            />
          </div>
          <button type="submit" className="w-full sm:w-auto bg-orange-500 hover:bg-orange-600 text-white px-6 py-2.5 rounded-xl font-bold transition-colors">
            Actualizar
          </button>
        </form>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-neutral-200 overflow-hidden">
        <div className="bg-orange-50 px-6 py-4 border-b border-orange-100">
          <h2 className="text-xl font-bold text-orange-900">
            Producción para: {format(targetDate, "EEEE d 'de' MMMM", { locale: es })}
          </h2>
          <p className="text-orange-700">{orders.length} pedidos confirmados</p>
        </div>

        {consolidatedList.length === 0 ? (
          <div className="p-8 text-center text-neutral-500">No hay pedidos registrados para esta fecha.</div>
        ) : (
          <div className="divide-y divide-neutral-100">
            {consolidatedList.map(item => (
              <details key={item.product.id} className="group p-4 bg-white hover:bg-neutral-50 cursor-pointer transition-colors">
                <summary className="flex justify-between items-center font-bold text-lg list-none outline-none">
                  <span className="text-neutral-800">{item.product.name}</span>
                  <span className="bg-orange-100 text-orange-800 px-4 py-1.5 rounded-full text-xl font-black shadow-sm">
                    {item.total} {item.product.unitType === 'unidad' ? 'un' : item.product.unitType}
                  </span>
                </summary>
                <div className="mt-4 pl-4 pt-4 border-t border-neutral-100 space-y-2">
                  {item.breakdown.map((b, idx) => (
                    <div key={idx} className="flex justify-between text-neutral-600">
                      <span>{b.customer}</span>
                      <span className="font-semibold">{b.quantity}</span>
                    </div>
                  ))}
                </div>
              </details>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
