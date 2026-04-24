import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const features = [
  {
    icon: '🌿',
    title: 'Natural Ingredients',
    desc: 'We source only the freshest fruits and natural ingredients — no artificial colours, flavours, or preservatives ever.',
  },
  {
    icon: '🍓',
    title: 'Fresh Fruits Daily',
    desc: 'Every morning, we handpick ripe seasonal fruits to ensure maximum flavour and nutrition in every pop.',
  },
  {
    icon: '🤲',
    title: 'Handmade Process',
    desc: 'Each pop is carefully crafted by hand, poured into moulds, and slow-frozen to perfection — the artisanal way.',
  },
  {
    icon: '✅',
    title: 'No Preservatives',
    desc: 'Our pops are made fresh and served fresh. We believe in honest food — what you taste is purely nature.',
  },
  {
    icon: '💚',
    title: 'Healthy Choice',
    desc: 'Low in sugar, rich in fruit, and full of goodness. Chill Pops is guilt-free happiness you can enjoy every day.',
  },
  {
    icon: '🌱',
    title: 'Eco-Friendly',
    desc: 'We use sustainable packaging and eco-friendly sticks, because we care about the planet as much as we care about taste.',
  },
];

export default function AboutSection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="about" className="about-section" style={{ padding: '7rem 0', position: 'relative', zIndex: 10 }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 2rem' }}>

        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          style={{ textAlign: 'center', marginBottom: '4rem' }}
        >
          <div className="section-label" style={{ justifyContent: 'center', marginBottom: '0.8rem' }}>
            <span>🌸</span>
            <span>Our Philosophy</span>
          </div>
          <h2 className="section-title" style={{ marginBottom: '1rem' }}>
            Made with <span>Love</span> &amp; Nature
          </h2>
          <p style={{ color: '#777', maxWidth: '540px', margin: '0 auto', lineHeight: 1.8, fontSize: '1.05rem' }}>
            At Chill Pops, we believe that the best ice cream is the kind that nature makes.
            Simple, honest, and bursting with real fruit flavour.
          </p>
        </motion.div>

        {/* 2-col layout: story + features */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'start' }}>

          {/* Story */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <div style={{
              background: 'linear-gradient(135deg, #ff4d6d, #ff8fa3)',
              borderRadius: '32px',
              padding: '3rem',
              color: 'white',
              position: 'relative',
              overflow: 'hidden',
            }}>
              <div style={{
                position: 'absolute', top: '-30px', right: '-30px',
                fontSize: '10rem', opacity: 0.1, lineHeight: 1,
              }}>🍦</div>

              <div style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.8rem', fontWeight: 700, marginBottom: '1.5rem', lineHeight: 1.2 }}>
                "Naturally Made.<br />Pure Happiness."
              </div>

              <p style={{ opacity: 0.9, lineHeight: 1.8, marginBottom: '2rem', fontSize: '0.95rem' }}>
                Chill Pops was born from a simple idea: ice cream should taste like the fruit it's made from.
                No complicated processes, no mystery ingredients — just the purest form of frozen happiness.
              </p>

              <p style={{ opacity: 0.85, lineHeight: 1.8, fontSize: '0.95rem' }}>
                Every pop we create is a tribute to nature's own flavours. We work with local farmers,
                use traditional methods, and put our hearts into every single lick you experience.
              </p>

              <div style={{
                marginTop: '2rem',
                display: 'flex',
                gap: '2rem',
              }}>
                {[
                  { val: '27+', label: 'Flavours' },
                  { val: '100%', label: 'Natural' },
                  { val: 'Daily', label: 'Fresh Made' },
                ].map(s => (
                  <div key={s.label}>
                    <div style={{ fontSize: '1.5rem', fontWeight: 800, fontFamily: "'Playfair Display', serif" }}>{s.val}</div>
                    <div style={{ fontSize: '0.75rem', opacity: 0.85, marginTop: '2px' }}>{s.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Features grid */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            {features.map((feat, i) => (
              <motion.div
                key={feat.title}
                className="about-feature-card"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
              >
                <div className="about-icon">{feat.icon}</div>
                <h3 style={{ fontWeight: 700, fontSize: '0.95rem', marginBottom: '0.5rem', color: '#1a1a1a' }}>
                  {feat.title}
                </h3>
                <p style={{ color: '#888', fontSize: '0.8rem', lineHeight: 1.6 }}>
                  {feat.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Mobile responsive */}
      <style>{`
        @media (max-width: 768px) {
          #about > div > div:last-child {
            grid-template-columns: 1fr !important;
          }
          #about > div > div {
            grid-template-columns: 1fr !important;
            gap: 2rem !important;
          }
        }
      `}</style>
    </section>
  );
}
