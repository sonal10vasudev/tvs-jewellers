'use client';
import { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import ProductCard from '@/components/ProductCard';

const categories = ['All', 'Gold Jewellery', 'Silver Jewellery', 'Silver Artefacts', 'Custom Work'];

export default function ProductsContent() {
  const searchParams = useSearchParams();
  const paramCategory = searchParams.get('category');
  const [activeFilter, setActiveFilter] = useState(paramCategory || 'All');
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (paramCategory) setActiveFilter(paramCategory);
  }, [paramCategory]);

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const url = activeFilter === 'All'
          ? '/api/products'
          : `/api/products?category=${encodeURIComponent(activeFilter)}`;
        const res = await fetch(url);
        const data = await res.json();
        setProducts(data.products || []);
      } catch (err) {
        console.error('Failed to fetch products:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, [activeFilter]);

  return (
    <div style={{ paddingTop: '120px', minHeight: '100vh' }}>
      <section className="section" id="products-page">
        <div className="container">
          <div className="section-header">
            <div className="section-tag">Our Collections</div>
            <h2>Explore Our Jewellery</h2>
            <p>Browse our complete catalog of handcrafted gold jewellery, silver ornaments, and bespoke silverware.</p>
            <div className="section-divider"></div>
          </div>

          <div className="filter-bar" id="category-filter">
            {categories.map((cat) => (
              <button
                key={cat}
                className={`filter-btn ${activeFilter === cat ? 'active' : ''}`}
                onClick={() => setActiveFilter(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          {loading ? (
            <div style={{ textAlign: 'center', padding: '80px 0', color: 'var(--color-text-muted)' }}>
              <div style={{ fontSize: '32px', marginBottom: '16px', animation: 'pulse 1.5s infinite' }}>✦</div>
              Loading collections...
            </div>
          ) : products.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '80px 0', color: 'var(--color-text-muted)' }}>
              No products found in this category.
            </div>
          ) : (
            <div className="products-grid">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
