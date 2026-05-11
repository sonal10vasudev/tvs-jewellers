'use client';
import Image from 'next/image';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function ProductCard({ product }) {
  const router = useRouter();
  const [adding, setAdding] = useState(false);
  const [added, setAdded] = useState(false);

  const stockStatus = product.stock === 0 || product.available === false
    ? 'out-of-stock'
    : product.stock <= 5
    ? 'low-stock'
    : 'in-stock';
  const stockLabel =
    stockStatus === 'out-of-stock' ? 'Out of Stock'
    : stockStatus === 'low-stock' ? 'Low Stock'
    : 'In Stock';

  const whatsappMsg = encodeURIComponent(
    `Hi, I'm interested in "${product.name}" (${product.priceRange || product.price_range}). Could you share more details?`
  );

  async function handleAddToCart() {
    setAdding(true);
    const res = await fetch('/api/cart', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ productId: product.id }),
    });
    if (res.status === 401) {
      router.push('/login?redirect=/products');
      return;
    }
    setAdded(true);
    setAdding(false);
    setTimeout(() => setAdded(false), 2500);
  }

  return (
    <div className="product-card" id={`product-${product.id}`}>
      <div className="product-img-wrapper">
        <Image
          src={product.image}
          alt={product.name}
          width={400}
          height={300}
          style={{ objectFit: 'cover' }}
        />
        <div className="product-img-overlay"></div>
        <span className={`stock-badge ${stockStatus}`}>
          {stockStatus === 'in-stock' ? '●' : stockStatus === 'low-stock' ? '◐' : '○'} {stockLabel}
        </span>
      </div>
      <div className="product-info">
        <div className="product-category">{product.category}</div>
        <h3>{product.name}</h3>
        <p>{product.description}</p>
        <div className="product-meta">
          <span className="product-price">{product.priceRange || product.price_range}</span>
          <span className="product-weight">{product.weight} · {product.purity}</span>
        </div>
        <a
          href={`https://wa.me/919845041842?text=${whatsappMsg}`}
          target="_blank"
          rel="noopener noreferrer"
          className="product-inquire"
        >
          💬 Enquire on WhatsApp
        </a>
        <button
          className={`product-cart-btn ${added ? 'added' : ''}`}
          onClick={handleAddToCart}
          disabled={adding || stockStatus === 'out-of-stock'}
        >
          {added ? '✓ Added to Cart' : adding ? 'Adding…' : '🛒 Save to Cart'}
        </button>
      </div>
    </div>
  );
}
