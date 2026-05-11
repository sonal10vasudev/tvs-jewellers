import { NextResponse } from 'next/server';
import { deleteAllSessions } from '@/lib/session';

export async function POST() {
  await deleteAllSessions();
  return NextResponse.json({ success: true });
}
