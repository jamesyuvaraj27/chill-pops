import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-scroll';

const IMAGES = [
  '/icepics/img1.jpg',
  '/icepics/img2.jpg',
  '/icepics/img3.jpg',
  '/icepics/img4.jpg',
  '/icepics/img5.jpg',
];

function FloatingEmoji({ emoji, x, y }) {
  return (
    <div
      className="float-emoji"
      style={{ left: x, top: y }}
    >
      {emoji}
    </div>
  );
}

export default function Hero() {
  const [floats, setFloats] = useState([]);
  const [imgIndex, setImgIndex] = useState(0);
  const [imgErrors, setImgErrors] = useState({});
  const intervalRef = useRef(null);

  // Cycle hero images
  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setImgIndex(i => (i + 1) % IMAGES.length);
    }, 3500);
    return () => clearInterval(intervalRef.current);
  }, []);

  const handleHeroClick = (e) => {
    const emojis = ['🍦', '🍧', '🌸', '✨', '💗', '🍓', '🥭'];
    const newFloat = {
      id: Date.now(),
      emoji: emojis[Math.floor(Math.random() * emojis.length)],
      x: e.clientX - 16,
      y: e.clientY - 16,
    };
    setFloats(f => [...f, newFloat]);
    setTimeout(() => setFloats(f => f.filter(x => x.id !== newFloat.id)), 3000);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.3 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } },
  };

  const currentImg = IMAGES[imgIndex];
  const hasError = imgErrors[currentImg];

  return (
    <section
      id="hero"
      className="hero-section"
      onClick={handleHeroClick}
      style={{ minHeight: '100vh', position: 'relative', zIndex: 1 }}
    >
      {/* Floating emojis on click */}
      {floats.map(f => (
        <FloatingEmoji key={f.id} emoji={f.emoji} x={f.x} y={f.y} />
      ))}

      <div style={{ maxWidth: '1200px', width: '100%', margin: '0 auto', padding: '6rem 2rem 4rem', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center' }}>

        {/* Left — text */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div variants={itemVariants}>
            <span className="hero-badge">
              <span>🌿</span>
              Naturally Made · No Artificial Ingredients
            </span>
          </motion.div>

          <motion.h1 className="hero-title" variants={itemVariants} style={{ marginTop: '1.5rem', marginBottom: '1.5rem' }}>
            Taste <span className="highlight">Nature</span><br />
            in Every Bite
          </motion.h1>

          <motion.p className="hero-subtitle" variants={itemVariants}>
            Hand-crafted fruit pops made from the freshest natural ingredients.
            No artificial colours, no shortcuts — just pure, blissful happiness in every lick.
          </motion.p>

          <motion.div
            variants={itemVariants}
            style={{ display: 'flex', gap: '1rem', marginTop: '2.5rem', flexWrap: 'wrap' }}
          >
            <Link to="menu" smooth duration={700} offset={-80}>
              <motion.button
                className="btn-primary"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Explore Menu 🍦
              </motion.button>
            </Link>
            <Link to="about" smooth duration={700} offset={-80}>
              <motion.button
                className="btn-outline"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.96 }}
              >
                Our Story →
              </motion.button>
            </Link>
          </motion.div>

          {/* Mini stats */}
          <motion.div
            variants={itemVariants}
            style={{ display: 'flex', gap: '2rem', marginTop: '3rem' }}
          >
            {[
              { val: '10K+', label: 'Pops Sold' },
              { val: '2.5K+', label: 'Happy Customers' },
              { val: '4.8★', label: 'Rating' },
            ].map(stat => (
              <div key={stat.label}>
                <div style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.6rem', fontWeight: 800, color: '#ff4d6d' }}>
                  {stat.val}
                </div>
                <div style={{ fontSize: '0.78rem', color: '#888', fontWeight: 500, marginTop: '2px' }}>{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* Right — image showcase */}
        <motion.div
          initial={{ opacity: 0, x: 60, scale: 0.95 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
          style={{ position: 'relative', display: 'flex', justifyContent: 'center' }}
        >
          <div style={{
            position: 'relative',
            width: '380px',
            height: '440px',
            borderRadius: '40px',
            overflow: 'hidden',
            boxShadow: '0 30px 80px rgba(255,77,109,0.35)',
          }}>
            {/* Animated image */}
            <motion.div
              key={imgIndex}
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8 }}
              style={{ position: 'absolute', inset: 0 }}
            >
              {!hasError ? (
                <img
                  src={currentImg}
                  alt="Chill Pops ice cream"
                  onError={() => setImgErrors(e => ({ ...e, [currentImg]: true }))}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              ) : (
                <div style={{
                  width: '100%', height: '100%',
                  background: 'linear-gradient(135deg, #ffe4ec, #fff0f3)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  flexDirection: 'column', gap: '1rem',
                }}>
                  <div style={{ fontSize: '6rem' }}>🍦</div>
                  <div style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.2rem', color: '#ff4d6d', textAlign: 'center', padding: '0 2rem' }}>
                    Add your photos to<br /><strong>/public/icepics/</strong>
                  </div>
                </div>
              )}
            </motion.div>

            {/* Overlay gradient at bottom */}
            <div style={{
              position: 'absolute', bottom: 0, left: 0, right: 0, height: '40%',
              background: 'linear-gradient(to top, rgba(255,77,109,0.5), transparent)',
              borderRadius: '0 0 40px 40px',
            }} />

            {/* Tag pill */}
            <div style={{
              position: 'absolute', bottom: '1.5rem', left: '1.5rem', right: '1.5rem',
              display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end',
            }}>
              <div style={{
                background: 'rgba(255,255,255,0.92)',
                backdropFilter: 'blur(12px)',
                borderRadius: '16px',
                padding: '0.7rem 1.1rem',
              }}>
                <div style={{ fontFamily: "'Playfair Display', serif", fontSize: '1rem', fontWeight: 700, color: '#ff4d6d' }}>
                  Naturally Made
                </div>
                <div style={{ fontSize: '0.75rem', color: '#666', marginTop: '1px' }}>Fresh every day</div>
              </div>
              <div style={{
                background: 'linear-gradient(135deg, #ff4d6d, #ff8fa3)',
                color: 'white',
                borderRadius: '14px',
                padding: '0.5rem 1rem',
                fontSize: '0.8rem',
                fontWeight: 700,
              }}>
                From ₹10
              </div>
            </div>

            {/* Image dots */}
            <div style={{
              position: 'absolute', top: '1.2rem', right: '1.2rem',
              display: 'flex', gap: '6px',
            }}>
              {IMAGES.map((_, i) => (
                <div key={i} style={{
                  width: i === imgIndex ? '18px' : '6px',
                  height: '6px',
                  borderRadius: '3px',
                  background: i === imgIndex ? 'white' : 'rgba(255,255,255,0.5)',
                  transition: 'all 0.3s ease',
                }} />
              ))}
            </div>
          </div>

          {/* Floating badge 1 */}
          <motion.div
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            style={{
              position: 'absolute',
              top: '-1.5rem',
              left: '-1.5rem',
              background: 'white',
              borderRadius: '20px',
              padding: '0.8rem 1.2rem',
              boxShadow: '0 8px 30px rgba(255,77,109,0.2)',
              display: 'flex',
              alignItems: 'center',
              gap: '0.6rem',
            }}
          >
            <span style={{ fontSize: '1.5rem' }}>🌿</span>
            <div>
              <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#1a1a1a' }}>No Artificial</div>
              <div style={{ fontSize: '0.65rem', color: '#888' }}>Ingredients</div>
            </div>
          </motion.div>

          {/* Floating badge 2 */}
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
            style={{
              position: 'absolute',
              bottom: '2rem',
              right: '-2rem',
              background: 'linear-gradient(135deg, #ff4d6d, #ff8fa3)',
              borderRadius: '20px',
              padding: '0.8rem 1.2rem',
              boxShadow: '0 12px 30px rgba(255,77,109,0.4)',
              color: 'white',
            }}
          >
            <div style={{ fontSize: '1.3rem', fontWeight: 800, fontFamily: "'Playfair Display', serif" }}>4.8★</div>
            <div style={{ fontSize: '0.65rem', opacity: 0.9 }}>Avg Rating</div>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        style={{
          position: 'absolute',
          bottom: '2rem',
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '0.4rem',
          color: '#aaa',
          fontSize: '0.75rem',
          fontWeight: 500,
        }}
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          style={{ fontSize: '1.2rem' }}
        >
          ↓
        </motion.div>
        <span>Scroll to explore</span>
      </motion.div>

      {/* Mobile responsive */}
      <style>{`
        @media (max-width: 768px) {
          #hero > div {
            grid-template-columns: 1fr !important;
            gap: 2rem !important;
            padding-top: 7rem !important;
          }
          #hero > div > div:last-child {
            display: none !important;
          }
        }
      `}</style>
    </section>
  );
}
