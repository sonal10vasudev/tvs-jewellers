import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="footer" id="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <h3>T Vasudeva Setty & Sons</h3>
            <p>
              A fourth generation jewellery store close to centenary. We deliver highly intricate
              handcrafted and machine aided Jewellery & Silverware. Trusted heritage since ~1926.
            </p>
          </div>
          <div className="footer-col">
            <h4>Quick Links</h4>
            <ul>
              <li><Link href="/">Home</Link></li>
              <li><Link href="/products">Collections</Link></li>
              <li><Link href="/contact">Contact Us</Link></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Categories</h4>
            <ul>
              <li><Link href="/products?category=Gold+Jewellery">Gold Jewellery</Link></li>
              <li><Link href="/products?category=Silver+Jewellery">Silver Jewellery</Link></li>
              <li><Link href="/products?category=Silver+Artefacts">Silver Artefacts</Link></li>
              <li><Link href="/products?category=Custom+Work">Custom Work</Link></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Contact</h4>
            <ul>
              <li><a href="tel:+919845041842">+91 98450 41842</a></li>
              <li><a href="https://wa.me/919845041842" target="_blank" rel="noopener noreferrer">WhatsApp</a></li>
              <li><a href="https://maps.google.com/?q=T+Vasudeva+Setty+and+Sons+Bengaluru" target="_blank" rel="noopener noreferrer">Directions</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} T Vasudeva Setty & Sons. All rights reserved.</p>
          <p>Ground Floor, Sri Krishna Building, 21, Avenue Rd, Bengaluru 560002</p>
        </div>
      </div>
    </footer>
  );
}
