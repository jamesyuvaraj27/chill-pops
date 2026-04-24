import { motion } from 'framer-motion';

const contactCards = [
  { icon: '📱', label: 'Primary',  number: '7306 230 906', href: 'tel:7306230906' },
  { icon: '📱', label: 'Alternate', number: '9705 208 588', href: 'tel:9705208588' },
];

const infoBlocks = [
  { icon: '🕐', title: 'Opening Hours', lines: ['Mon – Fri: 11 AM – 10 PM', 'Sat – Sun: 10 AM – 11 PM'] },
  { icon: '🌿', title: 'What We Offer',  lines: ['100% Natural Ingredients', 'Fresh Fruit Pops Daily', 'Bulk Orders Welcome'] },
  { icon: '📍', title: 'Find Us',        lines: ['Guntur, Andhra Pradesh', 'India'] },
];

export default function ContactSection() {
  return (
    <section id="contact" style={{ background: 'white', padding: '7rem 0', position: 'relative', zIndex: 10 }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '0 2rem' }}>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          style={{ textAlign: 'center', marginBottom: '4rem' }}
        >
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#ff4d6d', marginBottom: '0.8rem' }}>
            <span>📞</span><span>Get in Touch</span>
          </div>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(2rem, 5vw, 3.2rem)', fontWeight: 800, letterSpacing: '-1px', color: '#1a1a1a', marginBottom: '0.8rem' }}>
            {"We'd Love to "}
            <span style={{ background: 'linear-gradient(135deg, #ff4d6d, #ff8fa3)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text', fontStyle: 'italic' }}>
              Hear You
            </span>
          </h2>
          <p style={{ color: '#777', maxWidth: '480px', margin: '0 auto', lineHeight: 1.7, fontSize: '1rem' }}>
            Want to know today's specials, place a bulk order, or just say hi?
            Call us — we're always happy to chat! 🍦
          </p>
        </motion.div>

        <div className="contact-grid">

          {/* Left pink info card */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          >
            <div style={{ background: 'linear-gradient(135deg, #ff4d6d 0%, #ff6b6b 50%, #ff8fa3 100%)', borderRadius: '28px', padding: '2.8rem', color: 'white', boxShadow: '0 20px 60px rgba(255,77,109,0.35)', position: 'relative', overflow: 'hidden' }}>
              <div style={{ position: 'absolute', top: '-20px', right: '-20px', fontSize: '9rem', opacity: 0.08, lineHeight: 1, userSelect: 'none' }}>🍦</div>
              <div style={{ fontSize: '2.5rem', marginBottom: '0.8rem' }}>🍦</div>
              <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.9rem', fontWeight: 800, marginBottom: '0.5rem' }}>Chill Pops</h3>
              <p style={{ opacity: 0.88, lineHeight: 1.7, marginBottom: '2rem', fontSize: '0.95rem' }}>
                Naturally made, handcrafted fruit pops. Call us for daily specials and bulk orders!
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                {contactCards.map(card => (
                  <motion.a
                    key={card.href}
                    href={card.href}
                    whileHover={{ x: 6 }}
                    transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                    style={{ display: 'flex', alignItems: 'center', gap: '1rem', background: 'rgba(255,255,255,0.16)', border: '1px solid rgba(255,255,255,0.25)', borderRadius: '16px', padding: '1rem 1.4rem', textDecoration: 'none', color: 'white', backdropFilter: 'blur(10px)' }}
                  >
                    <span style={{ fontSize: '1.4rem' }}>{card.icon}</span>
                    <div>
                      <div style={{ fontSize: '0.72rem', opacity: 0.8, marginBottom: '2px', fontWeight: 600, letterSpacing: '0.05em', textTransform: 'uppercase' }}>{card.label}</div>
                      <div style={{ fontWeight: 700, fontSize: '1.05rem' }}>{card.number}</div>
                    </div>
                    <span style={{ marginLeft: 'auto', opacity: 0.7 }}>→</span>
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right info blocks */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}
          >
            {infoBlocks.map((block, i) => (
              <motion.div
                key={block.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -4, boxShadow: '0 16px 40px rgba(255,77,109,0.15)' }}
                style={{ background: '#fff0f3', borderRadius: '20px', padding: '1.5rem 1.8rem', display: 'flex', alignItems: 'flex-start', gap: '1.2rem', border: '1px solid #ffe4ec', cursor: 'default' }}
              >
                <div style={{ width: '48px', height: '48px', flexShrink: 0, background: 'linear-gradient(135deg, #ff4d6d, #ff8fa3)', borderRadius: '14px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.4rem', boxShadow: '0 6px 16px rgba(255,77,109,0.25)' }}>
                  {block.icon}
                </div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: '0.95rem', color: '#1a1a1a', marginBottom: '0.4rem' }}>{block.title}</div>
                  {block.lines.map(line => (
                    <div key={line} style={{ fontSize: '0.85rem', color: '#666', lineHeight: 1.7 }}>{line}</div>
                  ))}
                </div>
              </motion.div>
            ))}

            {/* Social row */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.35 }}
              style={{ background: '#1a1a1a', borderRadius: '20px', padding: '1.5rem 1.8rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}
            >
              <div>
                <div style={{ color: 'white', fontWeight: 700, fontSize: '0.95rem', marginBottom: '0.2rem' }}>Follow Us</div>
                <div style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.8rem' }}>Stay updated on new flavours</div>
              </div>
              <div style={{ display: 'flex', gap: '0.6rem' }}>
                {[
                  { icon: '📸', label: 'Instagram' },
                  { icon: '👍', label: 'Facebook' },
                  { icon: '▶️', label: 'YouTube' },
                ].map(s => (
                  <motion.a
                    key={s.label}
                    href="#"
                    title={s.label}
                    whileHover={{ scale: 1.15, y: -3 }}
                    whileTap={{ scale: 0.9 }}
                    transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                    style={{ width: '42px', height: '42px', borderRadius: '12px', background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.1rem', textDecoration: 'none', cursor: 'pointer' }}
                  >
                    {s.icon}
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      <style>{`
        .contact-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 2.5rem;
          align-items: start;
        }
        @media (max-width: 768px) {
          .contact-grid { grid-template-columns: 1fr !important; gap: 2rem !important; }
        }
      `}</style>
    </section>
  );
}
