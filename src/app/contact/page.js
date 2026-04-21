import InquiryForm from '@/components/InquiryForm';
import SocialLinks from '@/components/SocialLinks';
import MapEmbed from '@/components/MapEmbed';

export const metadata = {
  title: 'Contact Us | T Vasudeva Setty & Sons',
  description: 'Get in touch with T Vasudeva Setty & Sons via WhatsApp, phone, or visit our store at Avenue Road, Bengaluru.',
};

export default function ContactPage() {
  return (
    <div style={{ paddingTop: '120px', minHeight: '100vh' }}>
      <section className="section" id="contact-page">
        <div className="container">
          <div className="section-header">
            <div className="section-tag">Get In Touch</div>
            <h2>Contact Us</h2>
            <p>We would love to hear from you. Reach out through any of the channels below or fill in the inquiry form.</p>
            <div className="section-divider"></div>
          </div>

          <div className="contact-grid">
            <div>
              <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '24px', marginBottom: '8px', color: 'var(--color-gold)' }}>
                Send Us an Inquiry
              </h3>
              <p style={{ color: 'var(--color-text-muted)', fontSize: '14px', marginBottom: '28px' }}>
                Fill out the form and we will respond within 24 hours.
              </p>
              <InquiryForm />
            </div>

            <div>
              <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '24px', marginBottom: '8px', color: 'var(--color-gold)' }}>
                Reach Us Directly
              </h3>
              <p style={{ color: 'var(--color-text-muted)', fontSize: '14px', marginBottom: '28px' }}>
                Connect with us on your preferred platform.
              </p>
              <SocialLinks />
            </div>
          </div>

          {/* Store Info Cards */}
          <div className="store-info-grid" id="store-info">
            <div className="store-info-card">
              <h4>📍 Address</h4>
              <p>Ground Floor, Sri Krishna Building,<br />21, Avenue Rd, Cubbonpete,<br />Nagarathpete, Bengaluru 560002</p>
            </div>
            <div className="store-info-card">
              <h4>🕐 Business Hours</h4>
              <p>Monday – Saturday<br />10:00 AM – 8:00 PM<br />Sunday: Closed</p>
            </div>
            <div className="store-info-card">
              <h4>📞 Phone</h4>
              <p><a href="tel:+919845041842" style={{ color: 'var(--color-gold)' }}>+91 98450 41842</a><br />Available during business hours</p>
            </div>
          </div>

          {/* Google Maps */}
          <div style={{ marginTop: '48px' }}>
            <div className="section-header" style={{ marginBottom: '32px' }}>
              <div className="section-tag">Find Us</div>
              <h2>Our Location</h2>
              <p>Avenue Road, in the heart of Bengaluru&apos;s iconic jewellery district.</p>
            </div>
            <MapEmbed />
          </div>
        </div>
      </section>
    </div>
  );
}
