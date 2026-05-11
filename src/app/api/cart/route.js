import { NextResponse } from 'next/server';
import { getSession } from '@/lib/session';
import { getAdminSupabase } from '@/lib/supabase-admin';

export async function GET() {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: 'Not logged in' }, { status: 401 });

  try {
    const adminDb = getAdminSupabase();
    const { data: cartItems } = await adminDb
      .from('carts')
      .select('id, quantity, product_id, products(id, name, category, price_range, image, stock)')
      .eq('user_id', session.userId);

    return NextResponse.json({ cart: cartItems || [] });
  } catch {
    return NextResponse.json({ cart: [] });
  }
}

export async function POST(request) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: 'Not logged in' }, { status: 401 });

  try {
    const { productId, quantity = 1 } = await request.json();
    if (!productId) return NextResponse.json({ error: 'Product ID required' }, { status: 400 });

    const adminDb = getAdminSupabase();
    const { error } = await adminDb
      .from('carts')
      .upsert(
        { user_id: session.userId, product_id: productId, quantity },
        { onConflict: 'user_id,product_id' }
      );

    if (error) throw error;
    return NextResponse.json({ success: true });
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

export async function DELETE(request) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: 'Not logged in' }, { status: 401 });

  try {
    const { productId } = await request.json();
    const adminDb = getAdminSupabase();
    await adminDb
      .from('carts')
      .delete()
      .eq('user_id', session.userId)
      .eq('product_id', productId);

    return NextResponse.json({ success: true });
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
