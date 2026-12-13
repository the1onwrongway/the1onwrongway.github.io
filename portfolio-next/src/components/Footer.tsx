'use client';

interface FooterProps {
  site: {
    socials: Array<{ label: string; href: string }>;
  };
}

export default function Footer({ site }: FooterProps) {
  return (
    <footer id="contact" className="footer section-tight" style={{ marginTop: 'auto' }}>
      <p className="footer__credit">SYSTEM DESIGNED & ENGINEERED BY MILAN GABRIEL</p>
      <div className="footer__links">
        {site.socials.map((social, idx) => (
          <a key={idx} href={social.href} className="footer__link">
            {social.label}
          </a>
        ))}
      </div>
    </footer>
  );
}