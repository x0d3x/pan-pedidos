'use client';

import { useTransition } from 'react';
import { toggleCustomerProduct } from '../../actions';

export default function ProductAssigner({ 
  customer, 
  product, 
  initialIsAssigned 
}: { 
  customer: any; 
  product: any; 
  initialIsAssigned: boolean;
}) {
  const [isPending, startTransition] = useTransition();

  const handleToggle = () => {
    startTransition(() => {
      toggleCustomerProduct(customer.id, product.id, !initialIsAssigned);
    });
  };

  return (
    <div className="flex items-center justify-between p-4 hover:bg-neutral-50 rounded-xl transition-colors">
      <div>
        <h4 className="font-bold text-neutral-800 text-lg">{product.name}</h4>
        <p className="text-sm text-neutral-500">Unidad: {product.unitType}</p>
      </div>
      
      <button 
        onClick={handleToggle}
        disabled={isPending}
        className={`relative inline-flex h-8 w-14 items-center rounded-full transition-colors ${
          initialIsAssigned ? 'bg-orange-500' : 'bg-neutral-200'
        } ${isPending ? 'opacity-50 cursor-wait' : 'cursor-pointer'}`}
      >
        <span
          className={`inline-block h-6 w-6 transform rounded-full bg-white transition-transform shadow-sm ${
            initialIsAssigned ? 'translate-x-7' : 'translate-x-1'
          }`}
        />
      </button>
    </div>
  );
}
