export default function SocialLinks() {
  const channels = [
    {
      name: 'WhatsApp',
      icon: '💬',
      iconClass: 'whatsapp',
      desc: 'Chat with us instantly',
      href: 'https://wa.me/919845041842?text=Hi%2C%20I%27d%20like%20to%20know%20more%20about%20your%20jewellery%20collections.%0A%0AI%27m%20interested%20in%3A%0A-%20Gold%20Jewellery%0A-%20Silver%20Jewellery%0A-%20Silver%20Artefacts%0A-%20Custom%20Designs%0A%0APlease%20share%20details.',
    },
    {
      name: 'Phone',
      icon: '📞',
      iconClass: 'phone',
      desc: '+91 98450 41842',
      href: 'tel:+919845041842',
    },
    {
      name: 'Facebook',
      icon: '📘',
      iconClass: 'facebook',
      desc: 'Follow us on Facebook',
      href: 'https://www.facebook.com/',
    },
    {
      name: 'Instagram',
      icon: '📸',
      iconClass: 'instagram',
      desc: 'See our latest designs',
      href: 'https://www.instagram.com/t.vasudevasettysons/',
    },
  ];

  return (
    <div className="social-channels" id="social-links">
      {channels.map((ch) => (
        <a key={ch.name} href={ch.href} target="_blank" rel="noopener noreferrer" className="social-link">
          <div className={`social-icon ${ch.iconClass}`}>{ch.icon}</div>
          <div className="social-link-text">
            <h4>{ch.name}</h4>
            <p>{ch.desc}</p>
          </div>
        </a>
      ))}
    </div>
  );
}
