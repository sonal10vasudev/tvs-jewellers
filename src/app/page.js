import HeroSection from '@/components/HeroSection';
import ProductCard from '@/components/ProductCard';
import TestimonialCard from '@/components/TestimonialCard';
import Image from 'next/image';
import Link from 'next/link';
import products from '@/data/products.json';

export default function HomePage() {
  const featured = products.filter((p) => p.featured);
  const testimonials = [
    { name: 'Veeranna Asterix', text: 'Really we like many more antique and premium quality, best prices. The craftsmanship is truly exceptional and carries forward a legacy of fine Indian jewellery making.', rating: 5 },
    { name: 'Roopa Madhu', text: 'One stop shop for guaranteed and best quality jewellery and silver articles. Their attention to detail and customer service is outstanding. Highly recommended!', rating: 5 },
    { name: 'Suresh Kumar', text: 'Been a loyal customer for over 15 years. The hallmarked gold quality is unmatched and their custom design service is world class. A true heritage store.', rating: 5 },
  ];

  return (
    <>
      <HeroSection />

      {/* About Section */}
      <section className="section" id="about" style={{ background: 'var(--color-bg-alt)' }}>
        <div className="container">
          <div className="about-grid">
            <div className="about-content">
              <div className="section-tag">Our Legacy</div>
              <h3>A Century of Craftsmanship</h3>
              <p>
                We are a fourth generation Jewellery store — close to centenary. We have a skilled
                smith line and can cater to all your customization needs.
              </p>
              <p>
                We deliver highly intricate handcrafted and machine aided Jewellery & Silverware.
                We deal and manufacture 916 Hallmarked Jewellery and 925 Hallmarked Silver articles,
                Silver Jewellery.
              </p>
              <div className="about-badges">
                <div className="about-badge">
                  <span className="about-badge-icon">🏅</span>
                  <div className="about-badge-text">916 Hallmarked<span>Pure Gold Jewellery</span></div>
                </div>
                <div className="about-badge">
                  <span className="about-badge-icon">✦</span>
                  <div className="about-badge-text">925 Hallmarked<span>Sterling Silver</span></div>
                </div>
                <div className="about-badge">
                  <span className="about-badge-icon">🤲</span>
                  <div className="about-badge-text">Handcrafted<span>Master Artisans</span></div>
                </div>
              </div>
            </div>
            <div className="about-image-grid">
              <div className="about-img-wrapper">
                <Image src="/images/gold-necklace.png" alt="Gold Necklace" width={400} height={500} />
              </div>
              <div className="about-img-wrapper">
                <Image src="/images/gold-bangles.png" alt="Gold Bangles" width={250} height={250} />
              </div>
              <div className="about-img-wrapper">
                <Image src="/images/gold-earrings.png" alt="Gold Earrings" width={250} height={250} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="section" id="featured-products">
        <div className="container">
          <div className="section-header">
            <div className="section-tag">Our Collections</div>
            <h2>Featured Pieces</h2>
            <p>Discover our most sought-after creations, each piece a testament to generations of artistry.</p>
            <div className="section-divider"></div>
          </div>
          <div className="products-grid">
            {featured.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: '48px' }}>
            <Link href="/products" className="btn-outline">View All Collections →</Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section" id="testimonials" style={{ background: 'var(--color-bg-alt)' }}>
        <div className="container">
          <div className="section-header">
            <div className="section-tag">What Our Customers Say</div>
            <h2>Trusted by Generations</h2>
            <p>4.0 ★ rating on Google with hundreds of happy customers across Bengaluru.</p>
            <div className="section-divider"></div>
          </div>
          <div className="testimonials-grid">
            {testimonials.map((t, i) => (
              <TestimonialCard key={i} name={t.name} text={t.text} rating={t.rating} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section" id="cta" style={{ textAlign: 'center' }}>
        <div className="container">
          <div className="section-tag">Visit Us Today</div>
          <h2 style={{ marginBottom: '16px' }}>Begin Your Jewellery Journey</h2>
          <p style={{ color: 'var(--color-text-muted)', maxWidth: '500px', margin: '0 auto 32px' }}>
            Ground Floor, Sri Krishna Building, 21, Avenue Rd, Cubbonpete, Bengaluru 560002
          </p>
          <div className="hero-buttons" style={{ justifyContent: 'center' }}>
            <a href="tel:+919845041842" className="btn-primary">📞 Call Now</a>
            <a href="https://wa.me/919845041842" target="_blank" rel="noopener noreferrer" className="btn-outline">💬 WhatsApp Us</a>
          </div>
        </div>
      </section>
    </>
  );
}
