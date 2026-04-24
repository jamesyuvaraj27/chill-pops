import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import CountUp from 'react-countup';

const stats = [
  { icon: '🍦', value: 10000, suffix: '+', label: 'Pops Sold', desc: 'and counting every day' },
  { icon: '😊', value: 2500, suffix: '+', label: 'Happy Customers', desc: 'who keep coming back' },
  { icon: '⭐', value: 4.8, suffix: '★', label: 'Average Rating', desc: 'on every platform', decimals: 1 },
  { icon: '🌿', value: 100, suffix: '%', label: 'Natural Ingredients', desc: 'no exceptions, ever' },
];

export default function StatsSection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.3 });

  return (
    <section className="stats-section" style={{ padding: '5rem 0', position: 'relative', zIndex: 10 }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '0 2rem' }}>
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          style={{ textAlign: 'center', marginBottom: '3rem' }}
        >
          <h2 style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: 'clamp(2rem, 4vw, 3rem)',
            fontWeight: 800,
            color: 'white',
            marginBottom: '0.5rem',
          }}>
            Numbers That Speak For Us
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '1rem' }}>
            The proof is in the pops 🍦
          </p>
        </motion.div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: '1.5rem',
        }}>
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              className="stat-card"
              initial={{ opacity: 0, y: 40, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ scale: 1.05, y: -5 }}
              style={{
                background: 'rgba(255,255,255,0.12)',
                backdropFilter: 'blur(20px)',
                borderRadius: '28px',
                border: '1px solid rgba(255,255,255,0.2)',
                padding: '2.5rem 1.5rem',
                textAlign: 'center',
              }}
            >
              <motion.span
                className="stat-icon"
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity, delay: i * 0.5 }}
              >
                {stat.icon}
              </motion.span>
              <span className="stat-number">
                {inView ? (
                  <CountUp
                    end={stat.value}
                    decimals={stat.decimals || 0}
                    duration={2.5}
                    delay={i * 0.2}
                    separator=","
                  />
                ) : '0'}
                {stat.suffix}
              </span>
              <span className="stat-label" style={{ fontWeight: 700, fontSize: '1rem', marginTop: '0.3rem' }}>
                {stat.label}
              </span>
              <span style={{ color: 'rgba(255,255,255,0.65)', fontSize: '0.78rem', marginTop: '0.2rem', display: 'block' }}>
                {stat.desc}
              </span>
            </motion.div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .stats-section > div > div:last-child {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
        @media (max-width: 480px) {
          .stats-section > div > div:last-child {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
