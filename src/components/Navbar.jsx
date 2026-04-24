import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { scroller } from 'react-scroll';

const navLinks = [
  { label: 'Home',    to: 'hero'    },
  { label: 'Menu',    to: 'menu'    },
  { label: 'About',   to: 'about'   },
  { label: 'Reviews', to: 'reviews' },
  { label: 'Contact', to: 'contact' },
];

function scrollTo(id) {
  scroller.scrollTo(id, {
    duration: 700,
    smooth: 'easeInOutQuart',
    offset: -72,
  });
}

export default function Navbar() {
  const [scrolled,   setScrolled]   = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeLink, setActiveLink] = useState('hero');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 50);
      const ids = navLinks.map(l => l.to);
      for (let i = ids.length - 1; i >= 0; i--) {
        const el = document.getElementById(ids[i]);
        if (el && el.getBoundingClientRect().top <= 120) {
          setActiveLink(ids[i]);
          break;
        }
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  const handleNav = useCallback((id) => {
    const wasOpen = mobileOpen;
    setMobileOpen(false);
    setTimeout(() => scrollTo(id), wasOpen ? 320 : 0);
  }, [mobileOpen]);

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        style={{
          position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000,
          padding: scrolled ? '0.75rem 2rem' : '1.2rem 2rem',
          background: scrolled ? 'rgba(255,255,255,0.92)' : 'transparent',
          backdropFilter: scrolled ? 'blur(18px)' : 'none',
          WebkitBackdropFilter: scrolled ? 'blur(18px)' : 'none',
          borderBottom: scrolled ? '1px solid rgba(255,77,109,0.10)' : '1px solid transparent',
          boxShadow: scrolled ? '0 4px 24px rgba(255,77,109,0.08)' : 'none',
          transition: 'padding 0.4s ease, background 0.4s ease, box-shadow 0.4s ease',
        }}
      >
        <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>

          {/* Logo */}
          <button onClick={() => handleNav('hero')} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0, display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ fontSize: '1.5rem', lineHeight: 1 }}>🍦</span>
            <span style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.55rem', fontWeight: 800, background: 'linear-gradient(135deg, #ff4d6d, #ff8fa3)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text', letterSpacing: '-0.5px' }}>
              Chill Pops
            </span>
          </button>

          {/* Desktop links */}
          <div className="cp-desktop-nav" style={{ display: 'flex', alignItems: 'center', gap: '2.2rem' }}>
            {navLinks.map(link => (
              <button
                key={link.to}
                onClick={() => handleNav(link.to)}
                style={{
                  background: 'none', border: 'none', cursor: 'pointer',
                  padding: '0.3rem 0',
                  fontSize: '0.9rem',
                  fontWeight: activeLink === link.to ? 700 : 500,
                  fontFamily: "'DM Sans', sans-serif",
                  color: activeLink === link.to ? '#ff4d6d' : '#1a1a1a',
                  position: 'relative',
                  transition: 'color 0.3s ease',
                }}
              >
                {link.label}
                <span style={{
                  position: 'absolute', bottom: '-2px', left: 0,
                  height: '2px',
                  width: activeLink === link.to ? '100%' : '0%',
                  background: 'linear-gradient(135deg, #ff4d6d, #ff8fa3)',
                  borderRadius: '2px',
                  transition: 'width 0.35s cubic-bezier(0.22, 1, 0.36, 1)',
                  display: 'block',
                }} />
              </button>
            ))}
          </div>

          {/* Hamburger */}
          <button
            className="cp-hamburger"
            onClick={() => setMobileOpen(v => !v)}
            aria-label="Toggle menu"
            style={{ display: 'none', flexDirection: 'column', gap: '5px', background: 'none', border: 'none', cursor: 'pointer', padding: '6px', borderRadius: '8px' }}
          >
            {[0, 1, 2].map(i => (
              <span key={i} style={{
                display: 'block', width: '24px', height: '2.5px',
                background: '#1a1a1a', borderRadius: '4px',
                transformOrigin: 'center',
                transition: 'transform 0.35s cubic-bezier(0.22,1,0.36,1), opacity 0.25s ease',
                transform:
                  mobileOpen && i === 0 ? 'rotate(45deg) translate(5.5px, 5.5px)' :
                  mobileOpen && i === 2 ? 'rotate(-45deg) translate(5.5px, -5.5px)' : 'none',
                opacity: mobileOpen && i === 1 ? 0 : 1,
              }} />
            ))}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            style={{
              position: 'fixed', inset: 0, zIndex: 999,
              background: 'rgba(255,255,255,0.97)',
              backdropFilter: 'blur(24px)',
              WebkitBackdropFilter: 'blur(24px)',
              display: 'flex', flexDirection: 'column',
              alignItems: 'center', justifyContent: 'center',
              gap: '0.3rem',
            }}
          >
            {navLinks.map((link, i) => (
              <motion.div
                key={link.to}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
              >
                <button
                  onClick={() => handleNav(link.to)}
                  style={{
                    background: 'none', border: 'none', cursor: 'pointer',
                    fontFamily: "'Playfair Display', serif",
                    fontSize: 'clamp(2rem, 8vw, 2.8rem)',
                    fontWeight: 700,
                    color: activeLink === link.to ? '#ff4d6d' : '#1a1a1a',
                    padding: '0.5rem 1.5rem',
                    transition: 'color 0.3s ease',
                    letterSpacing: '-0.5px',
                    display: 'block',
                  }}
                >
                  {link.label}
                </button>
              </motion.div>
            ))}

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: navLinks.length * 0.06 + 0.05 }}
              style={{ marginTop: '2rem', display: 'flex', flexDirection: 'column', gap: '0.7rem', alignItems: 'center' }}
            >
              <a href="tel:7306230906" style={{
                background: 'linear-gradient(135deg, #ff4d6d, #ff8fa3)',
                color: 'white', padding: '0.75rem 2.2rem',
                borderRadius: '50px', fontWeight: 700, fontSize: '1rem',
                textDecoration: 'none', fontFamily: "'DM Sans', sans-serif",
                boxShadow: '0 8px 24px rgba(255,77,109,0.3)',
              }}>
                📱 7306 230 906
              </a>
              <a href="tel:9705208588" style={{ color: '#aaa', fontSize: '0.85rem', textDecoration: 'none', fontFamily: "'DM Sans', sans-serif" }}>
                or 9705 208 588
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @media (max-width: 768px) {
          .cp-desktop-nav { display: none !important; }
          .cp-hamburger   { display: flex !important; }
        }
      `}</style>
    </>
  );
}
