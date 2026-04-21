import { NextResponse } from 'next/server';
import productsData from '@/data/products.json';

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get('category');

  // Randomize stock slightly on each request to simulate live data
  const products = productsData.map((p) => ({
    ...p,
    stock: Math.max(0, p.stock + Math.floor(Math.random() * 7) - 3),
  }));

  const filtered = category
    ? products.filter((p) => p.category === category)
    : products;

  return NextResponse.json({
    products: filtered,
    total: filtered.length,
    timestamp: new Date().toISOString(),
  });
}
