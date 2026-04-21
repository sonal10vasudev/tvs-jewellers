import Image from 'next/image';

export default function ProductCard({ product }) {
  const stockStatus = product.stock === 0 ? 'out-of-stock' : product.stock <= 5 ? 'low-stock' : 'in-stock';
  const stockLabel = product.stock === 0 ? 'Out of Stock' : product.stock <= 5 ? 'Low Stock' : 'In Stock';
  const whatsappMsg = encodeURIComponent(
    `Hi, I'm interested in "${product.name}" (${product.priceRange}). Could you share more details?`
  );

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
          <span className="product-price">{product.priceRange}</span>
          <span className="product-weight">{product.weight} · {product.purity}</span>
        </div>
        <a
          href={`https://wa.me/919845041842?text=${whatsappMsg}`}
          target="_blank"
          rel="noopener noreferrer"
          className="product-inquire"
        >
          💬 Inquire on WhatsApp
        </a>
      </div>
    </div>
  );
}
