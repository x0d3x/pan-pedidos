import { NextResponse } from 'next/server';
import { getDb } from '@/lib/db';
import { cookies } from 'next/headers';

export async function POST(request: Request) {
  try {
    const { phone, pin } = await request.json();

    if (!phone) {
      return NextResponse.json({ error: 'Teléfono es requerido' }, { status: 400 });
    }

    const db = await getDb();
    const user = await db.user.findUnique({
      where: { phone },
      include: { customer: true }
    });

    if (!user || !user.isActive) {
      return NextResponse.json({ error: 'Usuario no encontrado o inactivo' }, { status: 401 });
    }

    if (user.role === 'ADMIN') {
      if (!pin || user.pin !== pin) {
        return NextResponse.json({ error: 'PIN incorrecto para administrador' }, { status: 401 });
      }
    }

    const cookieStore = await cookies();
    cookieStore.set('session_user_id', user.id, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 60 * 60 * 24 * 30
    });
    cookieStore.set('session_user_role', user.role, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 60 * 60 * 24 * 30
    });

    return NextResponse.json({
      success: true,
      role: user.role,
      name: user.name,
      redirect: user.role === 'ADMIN' ? '/admin' : '/pedidos'
    });

  } catch (error) {
    console.error('Login error:', error);
    return NextResponse.json({ error: 'Error interno del servidor' }, { status: 500 });
  }
}
