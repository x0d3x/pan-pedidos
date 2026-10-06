import { cookies } from 'next/headers';
import { getDb } from './db';

export async function getSession() {
  const cookieStore = await cookies();
  const userId = cookieStore.get('session_user_id')?.value;
  
  if (!userId) return null;

  const db = await getDb();
  const user = await db.user.findUnique({
    where: { id: userId },
    include: { customer: true }
  });

  return user;
}
