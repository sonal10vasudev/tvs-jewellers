'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';

export default function CartPage() {
  const router = useRouter();
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(true);
  const [removing, setRemoving] = useState({});

  async function fetchCart() {
    const res = await fetch('/api/cart');
    if (res.status === 401) { router.push('/login?redirect=/cart'); return; }
    const data = await res.json();
    setCart(data.cart || []);
    setLoading(false);
  }

  useEffect(() => { fetchCart(); }, []);

  async function removeItem(productId) {
    setRemoving((r) => ({ ...r, [productId]: true }));
    await fetch('/api/cart', {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ productId }),
    });
    setCart((c) => c.filter((item) => item.product_id !== productId));
    setRemoving((r) => ({ ...r, [productId]: false }));
  }

  const whatsappMsg = encodeURIComponent(
    `Hi! I'd like to enquire about the following items from your collection:\n\n` +
    cart.map((item) => `• ${item.products?.name} (${item.products?.price_range}) ×${item.quantity}`).join('\n') +
    `\n\nPlease share availability and details.`
  );

  if (loading) return <div className="auth-page"><div className="admin-loading">Loading your cart…</div></div>;

  return (
    <div className="section" style={{ minHeight: '100vh', paddingTop: '120px' }}>
      <div className="container">
        <div className="section-header">
          <div className="section-tag">My Saved Items</div>
          <h2>Your Cart</h2>
          <div className="section-divider" />
        </div>

        {cart.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '60px 0' }}>
            <p style={{ color: 'var(--color-text-muted)', marginBottom: '24px' }}>Your cart is empty.</p>
            <a href="/products" className="btn-primary">Browse Collections →</a>
          </div>
        ) : (
          <>
            <div className="cart-grid">
              {cart.map((item) => {
                const product = item.products;
                if (!product) return null;
                return (
                  <div key={item.id} className="cart-item-card">
                    <div className="cart-item-img">
                      <Image src={product.image || '/images/gold-necklace.png'} alt={product.name} width={100} height={100} style={{ objectFit: 'cover' }} />
                    </div>
                    <div className="cart-item-info">
                      <div className="product-category">{product.category}</div>
                      <h3>{product.name}</h3>
                      <p className="cart-item-price">{product.price_range || product.priceRange}</p>
                    </div>
                    <button
                      className="cart-remove-btn"
                      onClick={() => removeItem(item.product_id)}
                      disabled={removing[item.product_id]}
                      aria-label="Remove from cart"
                    >
                      ✕
                    </button>
                  </div>
                );
              })}
            </div>
            <div style={{ textAlign: 'center', marginTop: '48px' }}>
              <a
                href={`https://wa.me/919845041842?text=${whatsappMsg}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
                style={{ fontSize: '16px', padding: '16px 40px' }}
              >
                💬 Enquire All Items on WhatsApp
              </a>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
