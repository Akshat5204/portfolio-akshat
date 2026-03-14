import React, { useEffect, useState } from 'react';
import { Mail, MapPin, Phone, ChevronDown } from 'lucide-react';

const Hero = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Mount animation
    setIsVisible(true);
  }, []);

  return (
    <section className="hero" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', position: 'relative' }}>
      <div className="container">
        <div style={{ maxWidth: '800px' }}>
          <p className={`fade-in ${isVisible ? 'visible' : ''}`} style={{ color: 'var(--accent-primary)', fontWeight: '600', letterSpacing: '2px', textTransform: 'uppercase', marginBottom: '1rem' }}>
            Software Engineering Student
          </p>
          <h1 className={`fade-in delay-100 ${isVisible ? 'visible' : ''}`} style={{ fontSize: 'clamp(3rem, 8vw, 5rem)', marginBottom: '1.5rem', lineHeight: '1.1' }}>
            Hey, I'm <span className="text-gradient">Akshat Anand</span>
          </h1>
          <p className={`fade-in delay-200 ${isVisible ? 'visible' : ''}`} style={{ fontSize: '1.25rem', color: 'var(--text-secondary)', marginBottom: '2.5rem', maxWidth: '600px' }}>
            I'm a developer who loves building clean, scalable applications. I enjoy solving complex problems with Python, Java, and modern web technologies.
          </p>
          
          <div className={`fade-in delay-300 ${isVisible ? 'visible' : ''}`} style={{ display: 'flex', flexWrap: 'wrap', gap: '1.5rem', marginBottom: '3rem' }}>
            <a href="mailto:aksana5204@gmail.com" className="glass-card" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.75rem 1.25rem', borderRadius: '30px', fontWeight: '500', transition: 'all 0.3s' }}>
              <Mail size={18} color="var(--accent-primary)" />
              <span>aksana5204@gmail.com</span>
            </a>
            <div className="glass-card" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.75rem 1.25rem', borderRadius: '30px', fontWeight: '500' }}>
              <Phone size={18} color="var(--accent-secondary)" />
              <span>+91 8851036569</span>
            </div>
            <div className="glass-card" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.75rem 1.25rem', borderRadius: '30px', fontWeight: '500' }}>
              <MapPin size={18} color="var(--accent-tertiary)" />
              <span>New Delhi, India</span>
            </div>
          </div>
        </div>
      </div>
      
      {/* Scroll indicator */}
      <div className={`fade-in delay-300 ${isVisible ? 'visible' : ''}`} style={{ position: 'absolute', bottom: '2rem', left: '50%', transform: 'translateX(-50%)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem', color: 'var(--text-secondary)' }}>
        <span style={{ fontSize: '0.875rem', letterSpacing: '1px', textTransform: 'uppercase' }}>Scroll down</span>
        <div style={{ animation: 'bounce 2s infinite' }}>
            <ChevronDown color="var(--text-secondary)" />
        </div>
      </div>
      
      <style>{`
        @keyframes bounce {
          0%, 20%, 50%, 80%, 100% { transform: translateY(0); }
          40% { transform: translateY(-10px); }
          60% { transform: translateY(-5px); }
        }
      `}</style>
    </section>
  );
};

export default Hero;
