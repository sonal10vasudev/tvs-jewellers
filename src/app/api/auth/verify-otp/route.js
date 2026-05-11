import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';
import { getAdminSupabase } from '@/lib/supabase-admin';
import { createUserSession } from '@/lib/session';

export async function POST(request) {
  try {
    const { email, token, name, phone } = await request.json();
    if (!email || !token) {
      return NextResponse.json({ error: 'Email and OTP are required' }, { status: 400 });
    }

    // Verify OTP with Supabase
    const { data, error } = await supabase.auth.verifyOtp({
      email,
      token,
      type: 'email',
    });

    if (error) return NextResponse.json({ error: 'Invalid or expired OTP' }, { status: 400 });

    const user = data.user;
    if (!user) return NextResponse.json({ error: 'Verification failed' }, { status: 400 });

    // Upsert profile (create or update name/phone)
    let finalName = name || '';
    try {
      const adminDb = getAdminSupabase();
      const { data: existing } = await adminDb
        .from('profiles')
        .select('name, phone')
        .eq('id', user.id)
        .single();

      await adminDb.from('profiles').upsert({
        id: user.id,
        email: user.email,
        name: name || existing?.name || '',
        phone: phone || existing?.phone || '',
      }, { onConflict: 'id' });

      finalName = name || existing?.name || '';
    } catch { /* service role key not set — skip profile upsert */ }

    // Create our own session cookie
    await createUserSession(user.id, user.email, finalName);

    return NextResponse.json({ success: true, user: { email: user.email, name: finalName } });
  } catch (err) {
    return NextResponse.json({ error: 'Verification failed' }, { status: 500 });
  }
}
