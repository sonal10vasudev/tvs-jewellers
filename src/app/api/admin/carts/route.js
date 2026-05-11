import { NextResponse } from 'next/server';
import { getAdminSupabase } from '@/lib/supabase-admin';

// GET all user carts grouped by user — admin only (protected by middleware)
export async function GET() {
  try {
    const adminDb = getAdminSupabase();
    const { data, error } = await adminDb
      .from('carts')
      .select('user_id, quantity, product_id, products(id, name, category, price_range), profiles(name, email, phone)')
      .order('user_id');

    if (error) throw error;

    // Group by user
    const grouped = {};
    for (const item of data || []) {
      const uid = item.user_id;
      if (!grouped[uid]) {
        grouped[uid] = {
          userId: uid,
          name: item.profiles?.name || 'Unknown',
          email: item.profiles?.email || '—',
          phone: item.profiles?.phone || '—',
          items: [],
        };
      }
      grouped[uid].items.push({
        productId: item.product_id,
        productName: item.products?.name || 'Unknown',
        category: item.products?.category || '',
        priceRange: item.products?.price_range || '',
        quantity: item.quantity,
      });
    }

    return NextResponse.json({ carts: Object.values(grouped) });
  } catch (err) {
    return NextResponse.json({ error: err.message, carts: [] }, { status: 500 });
  }
}
