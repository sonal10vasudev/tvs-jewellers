import { NextResponse } from 'next/server';
import { getSession, getAdminSession } from '@/lib/session';

export async function GET() {
  const adminSession = await getAdminSession();
  if (adminSession) {
    return NextResponse.json({ role: 'admin' });
  }
  const userSession = await getSession();
  if (userSession) {
    return NextResponse.json({
      role: 'user',
      email: userSession.email,
      name: userSession.name,
      userId: userSession.userId,
    });
  }
  return NextResponse.json({ role: null });
}
