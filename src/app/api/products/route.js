import { NextResponse } from 'next/server';
import productsData from '@/data/products.json';
import { getAdminSupabase } from '@/lib/supabase-admin';
import { getAdminSession } from '@/lib/session';

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get('category');

  // Try fetching from Supabase first for live stock data
  try {
    const adminDb = getAdminSupabase();
    const query = adminDb.from('products').select('*').order('id');
    const { data } = category
      ? await query.eq('category', category)
      : await query;

    if (data && data.length > 0) {
      return NextResponse.json({ products: data, total: data.length, source: 'supabase' });
    }
  } catch { /* fall through to JSON */ }

  // Fallback to JSON
  const filtered = category
    ? productsData.filter((p) => p.category === category)
    : productsData;

  return NextResponse.json({
    products: filtered,
    total: filtered.length,
    source: 'json',
  });
}

// Admin: update stock + availability for a product
export async function PATCH(request) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  try {
    const { id, stock, available } = await request.json();
    if (!id) return NextResponse.json({ error: 'Product ID required' }, { status: 400 });

    const adminDb = getAdminSupabase();
    const updates = {};
    if (stock !== undefined) updates.stock = Number(stock);
    if (available !== undefined) updates.available = Boolean(available);

    const { error } = await adminDb.from('products').update(updates).eq('id', id);
    if (error) throw error;

    return NextResponse.json({ success: true });
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
