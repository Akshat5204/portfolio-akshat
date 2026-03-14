import { useEffect, useRef, useState } from 'react'
import './App.css'
import Hero from './components/Hero'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Experience from './components/Experience'

function App() {
  const vantaRef = useRef(null);
  const [vantaEffect, setVantaEffect] = useState(null);

  // Initialize Vanta background
  useEffect(() => {
    if (!vantaEffect && window.VANTA) {
      setVantaEffect(
        window.VANTA.NET({
          el: vantaRef.current,
          mouseControls: true,
          touchControls: true,
          gyroControls: false,
          minHeight: 200.00,
          minWidth: 200.00,
          scale: 1.00,
          scaleMobile: 1.00,
          color: 0xd97757, // Terracotta
          backgroundColor: 0x121212, // Dark block background
          points: 12.00,
          maxDistance: 22.00,
          spacing: 18.00,
          showDots: true
        })
      );
    }
    return () => {
      if (vantaEffect) vantaEffect.destroy();
    };
  }, [vantaEffect]);

  // Global scroll observer for fade-in elements
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    // Re-query elements, delay slightly to ensure DOM is ready
    setTimeout(() => {
      const hiddenElements = document.querySelectorAll('.fade-in:not(.hero .fade-in)');
      hiddenElements.forEach((el) => observer.observe(el));
    }, 100);

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <div ref={vantaRef} style={{ minHeight: '100vh', width: '100vw', overflowX: 'hidden' }}>
      <main style={{ position: 'relative', zIndex: 1 }}>
        <Hero />
        <Skills />
        <Projects />
        <Experience />
        
        {/* Simple Footer */}
        <footer style={{ textAlign: 'center', padding: '3rem 2rem', color: 'var(--text-secondary)', borderTop: '1px solid var(--glass-border)', marginTop: '4rem' }}>
          <p>© {new Date().getFullYear()} Akshat Anand. All rights reserved.</p>
        </footer>
      </main>
    </div>
  )
}

export default App
