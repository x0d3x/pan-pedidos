'use server';

import { getDb } from '@/lib/db';
import { revalidatePath } from 'next/cache';

export async function addProduct(formData: FormData) {
  const name = formData.get('name') as string;
  const unitType = formData.get('unitType') as string;
  if (!name || !unitType) return;

  const db = await getDb();
  await db.product.create({ data: { name, unitType } });
  revalidatePath('/admin/productos');
}

export async function addCustomer(formData: FormData) {
  const businessName = formData.get('businessName') as string;
  const contactName = formData.get('contactName') as string;
  const phone = formData.get('phone') as string;
  const address = formData.get('address') as string;
  if (!businessName || !phone) return;

  const db = await getDb();
  const user = await db.user.create({
    data: { phone, name: contactName || businessName, pin: '0000', role: 'CUSTOMER' }
  });
  await db.customer.create({
    data: {
      userId: user.id,
      businessName,
      contactName: contactName || '',
      phone,
      address: address || ''
    }
  });
  revalidatePath('/admin/clientes');
}

export async function toggleCustomerProduct(customerId: string, productId: string, isEnabled: boolean) {
  const db = await getDb();
  if (isEnabled) {
    await db.customerProduct.create({ data: { customerId, productId } });
  } else {
    await db.customerProduct.delete({
      where: { customerId_productId: { customerId, productId } }
    });
  }
  revalidatePath(`/admin/clientes/${customerId}`);
}
