'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [user, setUser] = useState(null); // { role, email, name } or null
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => { setMobileOpen(false); }, [pathname]);

  useEffect(() => {
    fetch('/api/auth/me').then((r) => r.json()).then((d) => {
      if (d.role) setUser(d);
      else setUser(null);
    }).catch(() => setUser(null));
  }, [pathname]); // re-check on route change

  async function handleLogout() {
    await fetch('/api/auth/logout', { method: 'POST' });
    setUser(null);
    router.push('/');
    router.refresh();
  }

  const links = [
    { href: '/', label: 'Home' },
    { href: '/products', label: 'Collections' },
    { href: '/contact', label: 'Contact' },
  ];

  return (
    <>
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`} id="main-nav">
        <div className="navbar-inner">
          <Link href="/" className="nav-logo">
            <div className="nav-logo-icon">T</div>
            <div className="nav-logo-text">
              T Vasudeva Setty &amp; Sons
              <span>Heritage Jewellers</span>
            </div>
          </Link>
          <ul className="nav-links">
            {links.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className={pathname === link.href ? 'active' : ''}>
                  {link.label}
                </Link>
              </li>
            ))}
            {user ? (
              <>
                <li>
                  <Link href="/cart" className={`nav-cart-link ${pathname === '/cart' ? 'active' : ''}`}>
                    🛒 Cart
                  </Link>
                </li>
                <li>
                  <button onClick={handleLogout} className="nav-logout-btn">
                    Logout
                  </button>
                </li>
              </>
            ) : (
              <li>
                <Link href="/login" className="nav-cta">Login</Link>
              </li>
            )}
          </ul>
          <button
            className="mobile-menu-btn"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
            id="mobile-menu-toggle"
          >
            <span></span><span></span><span></span>
          </button>
        </div>
      </nav>
      <div className={`mobile-nav ${mobileOpen ? 'open' : ''}`}>
        {links.map((link) => (
          <Link key={link.href} href={link.href}>{link.label}</Link>
        ))}
        {user ? (
          <>
            <Link href="/cart">🛒 Cart</Link>
            <button onClick={handleLogout} className="btn-primary" style={{ marginTop: '16px' }}>Logout</button>
          </>
        ) : (
          <Link href="/login" className="btn-primary" style={{ marginTop: '16px' }}>Login</Link>
        )}
      </div>
    </>
  );
}
