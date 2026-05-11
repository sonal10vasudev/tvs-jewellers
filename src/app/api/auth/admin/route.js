import { NextResponse } from 'next/server';
import { createAdminSession } from '@/lib/session';

export async function POST(request) {
  try {
    const { adminId, password } = await request.json();

    if (
      adminId !== process.env.ADMIN_ID ||
      password !== process.env.ADMIN_PASSWORD
    ) {
      // Slight delay to slow brute force
      await new Promise((r) => setTimeout(r, 800));
      return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 });
    }

    await createAdminSession();
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: 'Login failed' }, { status: 500 });
  }
}
