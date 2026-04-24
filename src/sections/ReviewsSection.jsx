import { motion } from 'framer-motion';
import { reviews } from '../data/menuData';

function StarRating({ count = 5 }) {
  return (
    <div className="stars">
      {'★'.repeat(count)}{'☆'.repeat(5 - count)}
    </div>
  );
}

export default function ReviewsSection() {
  return (
    <section id="reviews" className="reviews-section" style={{ padding: '7rem 0', position: 'relative', zIndex: 10 }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 2rem' }}>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          style={{ textAlign: 'center', marginBottom: '3.5rem' }}
        >
          <div className="section-label" style={{ justifyContent: 'center', marginBottom: '0.8rem' }}>
            <span>💬</span>
            <span>Happy Customers</span>
          </div>
          <h2 className="section-title" style={{ marginBottom: '0.8rem' }}>
            What They <span>Say</span>
          </h2>
          <p style={{ color: '#777', maxWidth: '480px', margin: '0 auto', lineHeight: 1.7 }}>
            Don't take our word for it — here's what our customers think about Chill Pops.
          </p>
        </motion.div>

        {/* Reviews grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '1.5rem',
        }}>
          {reviews.map((review, i) => (
            <motion.div
              key={review.id}
              className="review-card"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* Stars */}
              <StarRating count={review.rating} />

              {/* Comment */}
              <p style={{
                color: '#444',
                lineHeight: 1.7,
                fontSize: '0.9rem',
                margin: '0.8rem 0 1.2rem',
                fontStyle: 'italic',
              }}>
                "{review.comment}"
              </p>

              {/* Author */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
                <div className="review-avatar">
                  {review.initials}
                </div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: '0.9rem', color: '#1a1a1a' }}>{review.name}</div>
                  <div style={{ fontSize: '0.75rem', color: '#aaa', marginTop: '1px' }}>
                    {review.location} · {review.date}
                  </div>
                </div>
                <div style={{ marginLeft: 'auto', fontSize: '1.2rem' }}>🍦</div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Overall rating banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          style={{
            marginTop: '3rem',
            background: 'white',
            borderRadius: '24px',
            padding: '2rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '2rem',
            boxShadow: '0 4px 20px rgba(255,77,109,0.1)',
            flexWrap: 'wrap',
          }}
        >
          <div style={{ textAlign: 'center' }}>
            <div style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: '4rem',
              fontWeight: 800,
              background: 'linear-gradient(135deg, #ff4d6d, #ff8fa3)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              lineHeight: 1,
            }}>4.8</div>
            <div style={{ color: '#ffb347', fontSize: '1.5rem', marginTop: '4px' }}>★★★★★</div>
            <div style={{ color: '#888', fontSize: '0.8rem', marginTop: '4px' }}>Overall Rating</div>
          </div>

          <div style={{ width: '1px', height: '80px', background: '#f0f0f0' }} />

          <div>
            {[5, 4, 3].map(n => (
              <div key={n} style={{ display: 'flex', alignItems: 'center', gap: '0.7rem', marginBottom: '0.4rem' }}>
                <span style={{ fontSize: '0.8rem', color: '#888', width: '10px' }}>{n}</span>
                <div style={{ width: '120px', height: '6px', background: '#f5f5f5', borderRadius: '3px', overflow: 'hidden' }}>
                  <div style={{
                    height: '100%',
                    width: n === 5 ? '85%' : n === 4 ? '12%' : '3%',
                    background: 'linear-gradient(135deg, #ff4d6d, #ff8fa3)',
                    borderRadius: '3px',
                  }} />
                </div>
                <span style={{ fontSize: '0.75rem', color: '#aaa' }}>{n === 5 ? '85%' : n === 4 ? '12%' : '3%'}</span>
              </div>
            ))}
          </div>

          <div style={{ width: '1px', height: '80px', background: '#f0f0f0' }} />

          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '2rem', fontWeight: 800, color: '#1a1a1a' }}>2,500+</div>
            <div style={{ color: '#888', fontSize: '0.85rem', marginTop: '4px' }}>Total Reviews</div>
          </div>
        </motion.div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          #reviews > div > div:nth-child(2) {
            grid-template-columns: 1fr !important;
          }
        }
        @media (max-width: 480px) {
          #reviews > div > div:last-child > div:first-child + div + div + div + div {
            display: none;
          }
        }
      `}</style>
    </section>
  );
}
