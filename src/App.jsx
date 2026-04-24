import './styles/global.css';
import ExplosionCanvas from './components/ExplosionCanvas';
import Navbar from './components/Navbar';
import Marquee from './components/Marquee';
import Hero from './sections/Hero';
import MenuSection from './sections/MenuSection';
import AboutSection from './sections/AboutSection';
import StatsSection from './sections/StatsSection';
import ReviewsSection from './sections/ReviewsSection';
import ContactSection from './sections/ContactSection';
import Footer from './components/Footer';

export default function App() {
  return (
    <>
      {/* Continuous scroll-reactive background */}
      <ExplosionCanvas />

      {/* Fixed navbar */}
      <Navbar />

      {/* Main content stack */}
      <main style={{ position: 'relative', zIndex: 1 }}>
        <Hero />
        <Marquee />
        <MenuSection />
        <AboutSection />
        <StatsSection />
        <ReviewsSection />
        <ContactSection />
        <Footer />
      </main>
    </>
  );
}
