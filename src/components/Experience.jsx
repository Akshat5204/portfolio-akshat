import React from 'react';
import { Briefcase, GraduationCap, Award, Calendar, ChevronRight } from 'lucide-react';

const Experience = () => {
  return (
    <section id="experience" className="container" style={{ padding: '6rem 2rem' }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '4rem' }}>

        {/* Education & Certs Column */}
        <div>
          <h2 className="section-title fade-in" style={{ textAlign: 'left', marginBottom: '2rem' }}>
            Academic <span className="text-gradient-alt">Journey</span>
          </h2>

          <div className="glass-card fade-in" style={{ padding: '2rem', marginBottom: '2rem', borderLeft: '4px solid var(--accent-secondary)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
              <div style={{ background: 'rgba(0,0,0,0.05)', padding: '0.75rem', borderRadius: '12px', color: 'var(--accent-secondary)' }}>
                <GraduationCap size={24} />
              </div>
              <div>
                <h3 style={{ fontSize: '1.25rem', fontFamily: 'var(--font-display)', color: 'var(--text-primary)' }}>Vellore Institute of Technology AP</h3>
                <p style={{ color: 'var(--text-secondary)' }}>B.Tech. in Computer Science Engineering (AI/ML)</p>
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '1.5rem', paddingTop: '1.5rem', borderTop: '1px solid rgba(0,0,0,0.05)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                <Calendar size={16} />
                <span>Sep 2022 - Jun 2026</span>
              </div>
              <div style={{ background: 'var(--accent-secondary)', padding: '0.25rem 1rem', borderRadius: '20px', fontWeight: 'bold', color: '#fff', fontSize: '0.9rem' }}>
                CGPA: 8.91/10.0
              </div>
            </div>
          </div>

          <h3 className="fade-in delay-100" style={{ fontSize: '1.5rem', fontFamily: 'var(--font-display)', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <Award size={24} color="var(--accent-primary)" />
            Certifications
          </h3>

          <div className="fade-in delay-200" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <a href="https://drive.google.com/file/d/10r4DY9JL40N2DawzEWRmZy8B4WdKozvL/view?usp=sharing" target="_blank" rel="noopener noreferrer" className="glass-card" style={{ padding: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', transition: 'transform 0.3s', textDecoration: 'none', color: 'inherit' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{ color: 'var(--accent-primary)' }}><ChevronRight size={20} /></div>
                <span style={{ fontWeight: '500' }}>Oracle Generative AI Certificate</span>
              </div>
              <span style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>July 2025</span>
            </a>
            <a href="https://drive.google.com/file/d/1vTUCA5clorskHw7a6rBYdEgccqw7psx5/view?usp=sharing" target="_blank" rel="noopener noreferrer" className="glass-card" style={{ padding: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', transition: 'transform 0.3s', textDecoration: 'none', color: 'inherit' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{ color: 'var(--accent-primary)' }}><ChevronRight size={20} /></div>
                <span style={{ fontWeight: '500' }}>MERN Full Stack Certification</span>
              </div>
              <span style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>August 2024</span>
            </a>
          </div>
        </div>

        {/* Experience Column */}
        <div>
          <h2 className="section-title fade-in delay-100" style={{ textAlign: 'left', marginBottom: '2rem' }}>
            Professional <span className="text-gradient">Experience</span>
          </h2>

          <div className="glass-card fade-in delay-200" style={{ padding: '2rem', position: 'relative' }}>
            {/* Timeline line */}
            <div style={{ position: 'absolute', left: '3rem', top: '5rem', bottom: '2rem', width: '2px', background: 'rgba(0,0,0,0.1)' }}></div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem', position: 'relative', zIndex: 1 }}>
              <div style={{ background: 'rgba(0,0,0,0.05)', padding: '0.75rem', borderRadius: '12px', color: 'var(--accent-primary)' }}>
                <Briefcase size={24} />
              </div>
              <div>
                <h3 style={{ fontSize: '1.25rem', fontFamily: 'var(--font-display)', color: 'var(--text-primary)' }}>Technical Core Team Member</h3>
                <p style={{ color: 'var(--accent-primary)', fontWeight: '500' }}>LITDAC Club</p>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.85rem', marginTop: '0.25rem' }}>
                  <Calendar size={14} />
                  <span>Dec 2023 - Present</span>
                </div>
              </div>
            </div>

            <ul style={{ paddingLeft: '4rem', listStyle: 'none', position: 'relative', zIndex: 1 }}>
              <li style={{ position: 'relative', marginBottom: '1.5rem', color: 'var(--text-primary)', fontSize: '0.95rem' }}>
                <div style={{ position: 'absolute', left: '-1.85rem', top: '0.4rem', width: '10px', height: '10px', borderRadius: '50%', background: 'var(--bg-secondary)', border: '2px solid var(--accent-primary)' }}></div>
                <strong>Organized</strong> IPL Databid, driving engagement through a highly competitive data-driven analytics competition.
              </li>
              <li style={{ position: 'relative', color: 'var(--text-primary)', fontSize: '0.95rem' }}>
                <div style={{ position: 'absolute', left: '-1.85rem', top: '0.4rem', width: '10px', height: '10px', borderRadius: '50%', background: 'var(--bg-secondary)', border: '2px solid var(--accent-primary)' }}></div>
                <strong>Managed data handling</strong> and developed robust result tracking mechanisms for complex bidding simulations.
              </li>
            </ul>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Experience;
