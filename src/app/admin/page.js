'use client';
import { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';

export default function AdminDashboard() {
  const router = useRouter();
  const [tab, setTab] = useState('stock');
  const [products, setProducts] = useState([]);
  const [carts, setCarts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState({});
  const [saveMsg, setSaveMsg] = useState({});

  const fetchProducts = useCallback(async () => {
    const res = await fetch('/api/products');
    const data = await res.json();
    // Add local editable state
    setProducts((data.products || []).map((p) => ({
      ...p,
      _stock: p.stock ?? 0,
      _available: p.available !== false,
    })));
  }, []);

  const fetchCarts = useCallback(async () => {
    const res = await fetch('/api/admin/carts');
    const data = await res.json();
    setCarts(data.carts || []);
  }, []);

  useEffect(() => {
    async function load() {
      setLoading(true);
      await Promise.all([fetchProducts(), fetchCarts()]);
      setLoading(false);
    }
    load();
  }, [fetchProducts, fetchCarts]);

  async function handleSave(product) {
    setSaving((s) => ({ ...s, [product.id]: true }));
    setSaveMsg((s) => ({ ...s, [product.id]: '' }));
    try {
      const res = await fetch('/api/products', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: product.id, stock: product._stock, available: product._available }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setSaveMsg((s) => ({ ...s, [product.id]: '✓ Saved' }));
      setTimeout(() => setSaveMsg((s) => ({ ...s, [product.id]: '' })), 2000);
    } catch (err) {
      setSaveMsg((s) => ({ ...s, [product.id]: '✗ ' + err.message }));
    } finally {
      setSaving((s) => ({ ...s, [product.id]: false }));
    }
  }

  async function handleLogout() {
    await fetch('/api/auth/logout', { method: 'POST' });
    router.push('/admin/login');
  }

  function updateProduct(id, field, value) {
    setProducts((ps) => ps.map((p) => p.id === id ? { ...p, [field]: value } : p));
  }

  return (
    <div className="admin-page">
      <div className="admin-topbar">
        <div className="admin-topbar-title">
          <span className="admin-badge">Admin</span>
          TVS Jewellers — Dashboard
        </div>
        <button onClick={handleLogout} className="admin-logout">Logout</button>
      </div>

      <div className="admin-tabs">
        <button className={`admin-tab ${tab === 'stock' ? 'active' : ''}`} onClick={() => setTab('stock')}>
          📦 Stock Manager
        </button>
        <button className={`admin-tab ${tab === 'carts' ? 'active' : ''}`} onClick={() => setTab('carts')}>
          🛒 User Carts {carts.length > 0 && <span className="admin-tab-badge">{carts.length}</span>}
        </button>
      </div>

      <div className="admin-content">
        {loading ? (
          <div className="admin-loading">Loading data…</div>
        ) : tab === 'stock' ? (
          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Category</th>
                  <th>Stock Qty</th>
                  <th>Available</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {products.map((p) => (
                  <tr key={p.id}>
                    <td className="admin-product-name">{p.name}</td>
                    <td><span className="admin-category-tag">{p.category}</span></td>
                    <td>
                      <input
                        type="number"
                        min="0"
                        className="admin-stock-input"
                        value={p._stock}
                        onChange={(e) => updateProduct(p.id, '_stock', e.target.value)}
                      />
                    </td>
                    <td>
                      <label className="admin-toggle">
                        <input
                          type="checkbox"
                          checked={p._available}
                          onChange={(e) => updateProduct(p.id, '_available', e.target.checked)}
                        />
                        <span className="admin-toggle-slider" />
                      </label>
                    </td>
                    <td>
                      <button
                        className="admin-save-btn"
                        onClick={() => handleSave(p)}
                        disabled={saving[p.id]}
                      >
                        {saving[p.id] ? '…' : 'Save'}
                      </button>
                      {saveMsg[p.id] && (
                        <span className={`admin-save-msg ${saveMsg[p.id].startsWith('✓') ? 'ok' : 'err'}`}>
                          {saveMsg[p.id]}
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="admin-carts">
            {carts.length === 0 ? (
              <div className="admin-empty">No user carts yet.</div>
            ) : (
              carts.map((user) => (
                <div key={user.userId} className="admin-cart-card">
                  <div className="admin-cart-user">
                    <div className="admin-cart-avatar">{(user.name || 'U')[0].toUpperCase()}</div>
                    <div>
                      <div className="admin-cart-name">{user.name || 'Unknown'}</div>
                      <div className="admin-cart-contact">{user.email} · {user.phone}</div>
                    </div>
                    <span className="admin-cart-count">{user.items.length} item{user.items.length !== 1 ? 's' : ''}</span>
                  </div>
                  <div className="admin-cart-items">
                    {user.items.map((item) => (
                      <div key={item.productId} className="admin-cart-item">
                        <span className="admin-cart-item-name">{item.productName}</span>
                        <span className="admin-cart-item-cat">{item.category}</span>
                        <span className="admin-cart-item-price">{item.priceRange}</span>
                        <span className="admin-cart-item-qty">×{item.quantity}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
}
