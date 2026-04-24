import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { creamBased, waterBased } from '../data/menuData';

function MenuCard({ item, index }) {
  const [hovered, setHovered] = useState(false);
  const [imgError, setImgError] = useState(false);

  return (
    <motion.div
      className="menu-card"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{
        duration: 0.5,
        delay: (index % 8) * 0.05,
        ease: [0.22, 1, 0.36, 1],
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {item.tag && (
        <div className="menu-card-badge">{item.tag}</div>
      )}

      {/* Image — uses item.image directly, no index cycling */}
      <div
        className="menu-card-img"
        style={{ position: 'relative', overflow: 'hidden' }}
      >
        {!imgError ? (
          <img
            src={item.image}
            alt={item.name}
            onError={() => setImgError(true)}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              transition: 'transform 0.5s ease',
              transform: hovered ? 'scale(1.08)' : 'scale(1)',
              display: 'block',
            }}
          />
        ) : (
          /* Fallback emoji if image file is missing */
          <div
            style={{
              width: '100%',
              height: '100%',
              background: 'linear-gradient(135deg, #ffe4ec, #fff0f3)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '3.5rem',
              transition: 'transform 0.5s ease',
              transform: hovered ? 'scale(1.1) rotate(5deg)' : 'scale(1)',
            }}
          >
            {item.emoji}
          </div>
        )}

        {/* Hover colour wash */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(to top, rgba(255,77,109,0.55), transparent)',
            opacity: hovered ? 1 : 0,
            transition: 'opacity 0.3s ease',
            pointerEvents: 'none',
          }}
        />
      </div>

      <div className="menu-card-body">
        <div className="menu-card-name">{item.name}</div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div className="menu-card-price">₹{item.price}</div>
          <div style={{ fontSize: '1rem' }}>{item.emoji}</div>
        </div>
      </div>
    </motion.div>
  );
}

export default function MenuSection() {
  const [activeTab, setActiveTab] = useState('cream');
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  const items = activeTab === 'cream' ? creamBased : waterBased;

  return (
    <section
      id="menu"
      className="menu-section"
      style={{ padding: '6rem 0', position: 'relative', zIndex: 10 }}
    >
      {/* Top wave */}
      <div className="wave-divider">
        <svg viewBox="0 0 1440 60" preserveAspectRatio="none" style={{ height: '60px', fill: '#ffffff' }}>
          <path d="M0,30 C360,60 1080,0 1440,30 L1440,0 L0,0 Z" />
        </svg>
      </div>

      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 2rem' }}>

        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          style={{ textAlign: 'center', marginBottom: '3rem' }}
        >
          <div
            className="section-label"
            style={{ justifyContent: 'center', marginBottom: '0.8rem' }}
          >
            <span>🍦</span>
            <span>Our Menu</span>
          </div>
          <h2 className="section-title" style={{ marginBottom: '1rem' }}>
            Pick Your <span>Perfect Pop</span>
          </h2>
          <p style={{ color: '#777', maxWidth: '500px', margin: '0 auto 2.5rem', lineHeight: 1.7 }}>
            Every pop is handcrafted daily using fresh fruits and natural ingredients.
            No shortcuts, just pure flavour.
          </p>

          {/* Tab switcher */}
          <div
            style={{
              display: 'inline-flex',
              background: 'white',
              borderRadius: '50px',
              padding: '0.4rem',
              boxShadow: '0 4px 20px rgba(255,77,109,0.10)',
              gap: '0.3rem',
            }}
          >
            <button
              className={`menu-tab ${activeTab === 'cream' ? 'active' : ''}`}
              onClick={() => setActiveTab('cream')}
            >
              🍦 Cream Based
            </button>
            <button
              className={`menu-tab ${activeTab === 'water' ? 'active' : ''}`}
              onClick={() => setActiveTab('water')}
            >
              🍧 Water Based
            </button>
          </div>
        </motion.div>

        {/* Cards grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            className="menu-grid"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            {items.map((item, index) => (
              <MenuCard key={item.id} item={item} index={index} />
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Bottom info banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          style={{
            marginTop: '3rem',
            background: 'white',
            borderRadius: '24px',
            padding: '1.4rem 2rem',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            boxShadow: '0 4px 20px rgba(255,77,109,0.08)',
            flexWrap: 'wrap',
            gap: '1rem',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div
              style={{
                background: 'linear-gradient(135deg, #ff4d6d, #ff8fa3)',
                borderRadius: '14px',
                padding: '0.65rem',
                fontSize: '1.4rem',
                lineHeight: 1,
              }}
            >
              {activeTab === 'cream' ? '🍦' : '🍧'}
            </div>
            <div>
              <div style={{ fontWeight: 700, color: '#1a1a1a', fontSize: '1rem' }}>
                {activeTab === 'cream' ? 'Cream Based' : 'Water Based'} Collection
              </div>
              <div style={{ color: '#888', fontSize: '0.82rem', marginTop: '2px' }}>
                {activeTab === 'cream'
                  ? `${creamBased.length} flavours · Rich & creamy`
                  : `${waterBased.length} flavours · Light & refreshing`}
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
            {items
              .filter(i => i.tag === 'Premium' || i.tag === 'Best Value' || i.tag === 'Fan Fav' || i.tag === 'Refreshing')
              .slice(0, 3)
              .map(item => (
                <span
                  key={item.id}
                  style={{
                    background: '#fff0f3',
                    color: '#ff4d6d',
                    padding: '0.28rem 0.75rem',
                    borderRadius: '50px',
                    fontSize: '0.75rem',
                    fontWeight: 600,
                  }}
                >
                  {item.emoji} {item.name}
                </span>
              ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}