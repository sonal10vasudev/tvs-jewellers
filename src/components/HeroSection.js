import Link from 'next/link';

export default function HeroSection() {
  return (
    <section className="hero" id="hero">
      <div className="hero-bg">
        <div className="hero-shimmer"></div>
      </div>
      <div className="hero-content">
        <div className="hero-badge">
          <span className="hero-badge-dot"></span>
          Fourth Generation Heritage Jewellers · Est. ~1926
        </div>
        <h1>T Vasudeva Setty & Sons</h1>
        <p>
          Crafting timeless elegance for nearly a century. Discover exquisite 916 Hallmarked Gold
          Jewellery and 925 Sterling Silver masterpieces, handcrafted in the heart of Bengaluru.
        </p>
        <div className="hero-buttons">
          <Link href="/products" className="btn-primary">
            Explore Collections ✦
          </Link>
          <Link href="/contact" className="btn-outline">
            Visit Our Store →
          </Link>
        </div>
      </div>
    </section>
  );
}
