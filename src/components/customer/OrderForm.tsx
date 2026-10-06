'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Minus, Plus, RefreshCw, CheckCircle2, Loader2 } from 'lucide-react';
import { addDays, format, isAfter, setHours, setMinutes } from 'date-fns';
import { es } from 'date-fns/locale';

interface Product {
  id: string;
  name: string;
  unitType: string;
}

interface OrderItem {
  productId: string;
  quantity: number;
}

interface OrderFormProps {
  products: Product[];
  lastOrder: any | null;
  customerId: string;
}

export default function OrderForm({ products, lastOrder, customerId }: OrderFormProps) {
  const [quantities, setQuantities] = useState<Record<string, number>>({});
  const [notes, setNotes] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  
  // Calculate valid delivery dates
  const today = new Date();
  const cutoffTime = setMinutes(setHours(new Date(), 20), 0); // 20:00 cutoff for MVP
  const canOrderForTomorrow = !isAfter(today, cutoffTime);
  
  const nextAvailableDate = canOrderForTomorrow ? addDays(today, 1) : addDays(today, 2);
  const [deliveryDate, setDeliveryDate] = useState(format(nextAvailableDate, 'yyyy-MM-dd'));

  const validDates = Array.from({ length: 7 }).map((_, i) => {
    const d = addDays(canOrderForTomorrow ? today : addDays(today, 1), i + 1);
    return format(d, 'yyyy-MM-dd');
  });

  const updateQty = (productId: string, delta: number) => {
    setQuantities(prev => {
      const current = prev[productId] || 0;
      const next = Math.max(0, current + delta);
      return { ...prev, [productId]: next };
    });
  };

  const repeatLastOrder = () => {
    if (!lastOrder) return;
    const newQty: Record<string, number> = {};
    lastOrder.items.forEach((item: OrderItem) => {
      newQty[item.productId] = item.quantity;
    });
    setQuantities(newQty);
  };

  const totalItems = Object.values(quantities).reduce((a, b) => a + b, 0);

  const handleSubmit = async () => {
    if (totalItems === 0) return alert('Debes seleccionar al menos un producto');
    
    setLoading(true);
    
    try {
      const items = Object.entries(quantities)
        .filter(([_, qty]) => qty > 0)
        .map(([productId, quantity]) => ({ productId, quantity }));

      const res = await fetch('/api/customer/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          deliveryDate,
          notes,
          items
        })
      });

      if (!res.ok) throw new Error('Error al enviar el pedido');
      
      setSuccess(true);
      window.scrollTo(0, 0);
    } catch (err) {
      alert('Hubo un problema al procesar tu pedido. Intenta nuevamente.');
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="bg-green-50 rounded-2xl p-8 text-center border border-green-200 mt-10 shadow-lg">
        <CheckCircle2 className="w-20 h-20 text-green-500 mx-auto mb-4" />
        <h2 className="text-2xl font-black text-green-800 mb-2">¡PEDIDO RECIBIDO!</h2>
        <p className="text-green-700 text-lg mb-6">Tu pedido ha sido registrado exitosamente para el día:</p>
        <div className="bg-white px-4 py-3 rounded-xl border border-green-200 font-bold text-xl text-neutral-800 mb-8 inline-block shadow-sm">
          {format(new Date(`${deliveryDate}T00:00:00`), "EEEE d 'de' MMMM", { locale: es })}
        </div>
        <button 
          onClick={() => window.location.reload()}
          className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-4 rounded-xl text-lg transition-colors shadow-md"
        >
          Hacer otro pedido
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {lastOrder && (
        <button 
          onClick={repeatLastOrder}
          className="w-full bg-blue-50 hover:bg-blue-100 border border-blue-200 text-blue-700 font-bold py-4 rounded-xl flex items-center justify-center gap-2 transition-colors active:scale-95 shadow-sm"
        >
          <RefreshCw className="w-5 h-5" />
          REPETIR ÚLTIMO PEDIDO
        </button>
      )}

      <div className="bg-white rounded-2xl shadow-sm border border-neutral-200 overflow-hidden">
        <div className="bg-neutral-50 px-4 py-3 border-b border-neutral-200 font-semibold text-neutral-700">
          Tus Productos Habituales
        </div>
        <div className="divide-y divide-neutral-100">
          {products.map(p => {
            const qty = quantities[p.id] || 0;
            return (
              <div key={p.id} className="p-4 flex items-center justify-between">
                <div>
                  <h3 className="font-bold text-lg text-neutral-800">{p.name}</h3>
                  <p className="text-sm text-neutral-500">Por {p.unitType}</p>
                </div>
                
                <div className="flex items-center gap-3 bg-neutral-50 p-1.5 rounded-xl border border-neutral-200">
                  <button 
                    onClick={() => updateQty(p.id, -10)}
                    disabled={qty === 0}
                    className="w-12 h-12 flex items-center justify-center rounded-lg bg-white border border-neutral-200 text-neutral-600 hover:bg-neutral-100 disabled:opacity-30 disabled:hover:bg-white active:scale-90 transition-transform shadow-sm"
                  >
                    <Minus className="w-6 h-6" />
                  </button>
                  <div className="w-12 text-center font-black text-xl text-neutral-900 select-none">
                    {qty}
                  </div>
                  <button 
                    onClick={() => updateQty(p.id, 10)}
                    className="w-12 h-12 flex items-center justify-center rounded-lg bg-orange-100 border border-orange-200 text-orange-600 hover:bg-orange-200 active:scale-90 transition-transform shadow-sm"
                  >
                    <Plus className="w-6 h-6" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-neutral-200 p-4 space-y-4">
        <div>
          <label className="block font-semibold text-neutral-800 mb-2">Fecha de Despacho</label>
          <select 
            value={deliveryDate}
            onChange={(e) => setDeliveryDate(e.target.value)}
            className="w-full bg-neutral-50 border border-neutral-300 text-neutral-900 text-lg rounded-xl focus:ring-orange-500 focus:border-orange-500 block p-4 shadow-inner outline-none"
          >
            {validDates.map(d => (
              <option key={d} value={d}>
                {format(new Date(`${d}T00:00:00`), "EEEE d 'de' MMMM", { locale: es })}
              </option>
            ))}
          </select>
        </div>
        
        <div>
          <label className="block font-semibold text-neutral-800 mb-2">Observaciones (Opcional)</label>
          <textarea 
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Escribe aquí cualquier indicación especial..."
            className="w-full bg-neutral-50 border border-neutral-300 text-neutral-900 rounded-xl focus:ring-orange-500 focus:border-orange-500 block p-4 shadow-inner outline-none resize-none h-24"
          />
        </div>
      </div>

      {/* Sticky Bottom Bar */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t border-neutral-200 shadow-[0_-10px_20px_-10px_rgba(0,0,0,0.1)] z-20">
        <div className="max-w-2xl mx-auto">
          <button 
            onClick={handleSubmit}
            disabled={totalItems === 0 || loading}
            className="w-full bg-orange-500 hover:bg-orange-600 text-white font-black py-4 rounded-xl text-lg flex items-center justify-center gap-2 transition-colors disabled:opacity-50 shadow-lg shadow-orange-500/30"
          >
            {loading ? <Loader2 className="w-6 h-6 animate-spin" /> : `CONFIRMAR PEDIDO (${totalItems} items)`}
          </button>
        </div>
      </div>
    </div>
  );
}
