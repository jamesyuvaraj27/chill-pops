import { motion } from 'framer-motion';
import { Link } from 'react-scroll';

const socials = [
  { icon: '📸', label: 'Instagram', href: '#' },
  { icon: '👍', label: 'Facebook', href: '#' },
  { icon: '🐦', label: 'Twitter', href: '#' },
  { icon: '▶️', label: 'YouTube', href: '#' },
];

const links = {
  Menu: [
    { label: 'Cream Based', to: 'menu' },
    { label: 'Water Based', to: 'menu' },
    { label: 'Seasonal Specials', to: 'menu' },
  ],
  Company: [
    { label: 'About Us', to: 'about' },
    { label: 'Reviews', to: 'reviews' },
    { label: 'Contact', to: 'contact' },
  ],
};

export default function Footer() {
  return (
    <footer className="footer" style={{ padding: '4rem 0 2rem', position: 'relative', zIndex: 10 }}>
      {/* Top wave */}
      <div className="wave-divider" style={{ position: 'absolute', top: '-1px', left: 0, right: 0 }}>
        <svg viewBox="0 0 1440 60" preserveAspectRatio="none" style={{ height: '60px', fill: '#1a1a1a' }}>
          <path d="M0,30 C360,60 1080,0 1440,30 L1440,60 L0,60 Z" />
        </svg>
      </div>

      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 2rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', gap: '3rem', marginBottom: '3rem' }}>

          {/* Brand */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '1rem' }}>
              <span style={{ fontSize: '1.6rem' }}>🍦</span>
              <div style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: '1.5rem',
                fontWeight: 800,
                background: 'linear-gradient(135deg, #ff8fa3, #ffb3c1)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}>
                Chill Pops
              </div>
            </div>
            <p style={{ color: 'rgba(255,255,255,0.55)', fontSize: '0.85rem', lineHeight: 1.8, maxWidth: '260px', marginBottom: '1.5rem' }}>
              Naturally made, handcrafted fruit pops with pure ingredients — no artificial anything. Just frozen happiness.
            </p>
            <div style={{ display: 'flex', gap: '0.6rem' }}>
              {socials.map(s => (
                <motion.a
                  key={s.label}
                  href={s.href}
                  className="social-btn"
                  title={s.label}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  {s.icon}
                </motion.a>
              ))}
            </div>
          </div>

          {/* Link groups */}
          {Object.entries(links).map(([title, items]) => (
            <div key={title}>
              <h4 style={{ color: 'white', fontWeight: 700, fontSize: '0.9rem', marginBottom: '1.2rem', letterSpacing: '0.05em' }}>
                {title}
              </h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                {items.map(item => (
                  <Link key={item.label} to={item.to} smooth duration={600} offset={-80}>
                    <span className="footer-link">{item.label}</span>
                  </Link>
                ))}
              </div>
            </div>
          ))}

          {/* Contact quick */}
          <div>
            <h4 style={{ color: 'white', fontWeight: 700, fontSize: '0.9rem', marginBottom: '1.2rem', letterSpacing: '0.05em' }}>
              Contact
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <a href="tel:7306230906" style={{ color: 'rgba(255,255,255,0.6)', textDecoration: 'none', fontSize: '0.85rem', transition: 'color 0.3s' }}
                onMouseEnter={e => e.target.style.color = '#ff8fa3'}
                onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,0.6)'}
              >
                📱 7306 230 906
              </a>
              <a href="tel:9705208588" style={{ color: 'rgba(255,255,255,0.6)', textDecoration: 'none', fontSize: '0.85rem' }}
                onMouseEnter={e => e.target.style.color = '#ff8fa3'}
                onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,0.6)'}
              >
                📱 9705 208 588
              </a>
              <div style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.8rem', lineHeight: 1.6, marginTop: '0.4rem' }}>
                🕐 Mon–Fri: 11am–10pm<br />
                Sat–Sun: 10am–11pm
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div style={{ height: '1px', background: 'rgba(255,255,255,0.08)', marginBottom: '1.5rem' }} />

        {/* Bottom row */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
          <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.8rem' }}>
            © {new Date().getFullYear()} Chill Pops. All rights reserved. Made with 💗 & natural ingredients.
          </p>
          <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
            <span style={{ fontSize: '1.2rem' }}>🍦</span>
            <span style={{ color: 'rgba(255,255,255,0.3)', fontSize: '0.8rem' }}>Naturally Made · Pure Happiness</span>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          footer > div > div:first-child {
            grid-template-columns: 1fr 1fr !important;
            gap: 2rem !important;
          }
          footer > div > div:first-child > div:first-child {
            grid-column: 1 / -1;
          }
          footer > div > div:last-child {
            flex-direction: column;
            align-items: flex-start;
            gap: 0.5rem !important;
          }
        }
        @media (max-width: 480px) {
          footer > div > div:first-child {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </footer>
  );
}
