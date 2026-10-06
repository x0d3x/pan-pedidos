import { NextResponse } from 'next/server';
import { getSession } from '@/lib/auth';
import { getDb } from '@/lib/db';
import { isAfter, setHours, setMinutes } from 'date-fns';

export async function POST(request: Request) {
  try {
    const user = await getSession();

    if (!user || user.role !== 'CUSTOMER' || !user.customer) {
      return NextResponse.json({ error: 'No autorizado' }, { status: 401 });
    }

    const { deliveryDate, notes, items } = await request.json();

    if (!deliveryDate || !items || items.length === 0) {
      return NextResponse.json({ error: 'Faltan datos del pedido' }, { status: 400 });
    }

    const today = new Date();
    const targetDate = new Date(`${deliveryDate}T00:00:00`);
    const cutoffTime = setMinutes(setHours(new Date(), 20), 0);
    const isTargetTomorrow = targetDate.getDate() === today.getDate() + 1;

    if (isTargetTomorrow && isAfter(today, cutoffTime)) {
      return NextResponse.json({ error: 'La hora límite para pedidos de mañana ya pasó' }, { status: 400 });
    }

    const db = await getDb();

    const order = await db.$transaction(async (tx) => {
      const newOrder = await tx.order.create({
        data: {
          customerId: user.customer!.id,
          targetDeliveryDate: targetDate,
          status: 'CONFIRMADO',
          notes: notes || null,
          items: {
            create: items.map((item: any) => ({
              productId: item.productId,
              quantity: item.quantity
            }))
          },
          statusHistory: {
            create: {
              status: 'CONFIRMADO',
              changedByUserId: user.id
            }
          }
        }
      });
      return newOrder;
    });

    return NextResponse.json({ success: true, orderId: order.id });

  } catch (error) {
    console.error('Error creating order:', error);
    return NextResponse.json({ error: 'Error al procesar el pedido' }, { status: 500 });
  }
}
