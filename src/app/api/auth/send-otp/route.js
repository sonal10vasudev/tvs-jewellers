import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';
import { getAdminSupabase } from '@/lib/supabase-admin';

export async function POST(request) {
  try {
    const { email, name, phone } = await request.json();
    if (!email) return NextResponse.json({ error: 'Email is required' }, { status: 400 });

    // Check if user already has a profile (is returning user)
    let isNewUser = true;
    try {
      const adminDb = getAdminSupabase();
      const { data: profile } = await adminDb
        .from('profiles')
        .select('id')
        .eq('email', email)
        .single();
      isNewUser = !profile;
    } catch { /* service role key not set — assume new user */ }

    // Send OTP via Supabase Auth
    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: {
        shouldCreateUser: true,
        data: { name: name || '', phone: phone || '' },
      },
    });

    if (error) return NextResponse.json({ error: error.message }, { status: 400 });

    return NextResponse.json({ success: true, isNewUser });
  } catch (err) {
    return NextResponse.json({ error: 'Failed to send OTP' }, { status: 500 });
  }
}
