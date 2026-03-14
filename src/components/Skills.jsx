import React, { useState } from 'react';
import { Terminal, Database, Code, Server, LineChart, Brain, Activity, PenTool } from 'lucide-react';

const Skills = () => {
  const [activeTab, setActiveTab] = useState('software'); // 'software' | 'data'

  const softwareSkills = [
    { name: 'Java', icon: <Code size={24} /> },
    { name: 'Python', icon: <Terminal size={24} /> },
    { name: 'System Design', icon: <Server size={24} /> },
    { name: 'React.js', icon: <PenTool size={24} /> },
    { name: 'Node.js', icon: <Activity size={24} /> },
    { name: 'REST APIs', icon: <Database size={24} /> },
  ];

  const dataSkills = [
    { name: 'Machine Learning', icon: <Brain size={24} /> },
    { name: 'Pandas & NumPy', icon: <Database size={24} /> },
    { name: 'Scikit-learn', icon: <Activity size={24} /> },
    { name: 'Streamlit', icon: <Terminal size={24} /> },
    { name: 'NLP', icon: <LineChart size={24} /> },
    { name: 'Statistical Analysis', icon: <PenTool size={24} /> },
  ];

  const currentSkills = activeTab === 'software' ? softwareSkills : dataSkills;

  return (
    <section id="skills" className="container" style={{ padding: '6rem 2rem' }}>
      <h2 className="section-title fade-in">
        Technical <span className="text-gradient-alt">Expertise</span>
      </h2>
      
      {/* Dual-Skill Toggle */}
      <div className="fade-in delay-100" style={{ display: 'flex', justifyContent: 'center', marginBottom: '4rem' }}>
        <div className="glass-card" style={{ display: 'flex', padding: '0.5rem', borderRadius: '50px' }}>
          <button 
            onClick={() => setActiveTab('software')}
            style={{
              background: activeTab === 'software' ? 'var(--text-primary)' : 'transparent',
              color: activeTab === 'software' ? 'var(--bg-secondary)' : 'var(--text-secondary)',
              border: 'none',
              padding: '0.75rem 2rem',
              borderRadius: '40px',
              fontWeight: '600',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              fontFamily: 'var(--font-sans)',
              fontSize: '1rem',
              boxShadow: activeTab === 'software' ? 'var(--glass-shadow)' : 'none'
            }}
          >
            Software Development
          </button>
          <button 
            onClick={() => setActiveTab('data')}
            style={{
              background: activeTab === 'data' ? 'var(--text-primary)' : 'transparent',
              color: activeTab === 'data' ? 'var(--bg-secondary)' : 'var(--text-secondary)',
              border: 'none',
              padding: '0.75rem 2rem',
              borderRadius: '40px',
              fontWeight: '600',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              fontFamily: 'var(--font-sans)',
              fontSize: '1rem',
              boxShadow: activeTab === 'data' ? 'var(--glass-shadow)' : 'none'
            }}
          >
            Data Analytics & ML
          </button>
        </div>
      </div>

      {/* Skills Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '1.5rem', minHeight: '200px' }}>
        {currentSkills.map((skill, index) => (
          <div 
            key={`${activeTab}-${skill.name}`}
            className="glass-card" 
            style={{ 
              padding: '2rem 1.5rem', 
              display: 'flex', 
              flexDirection: 'column', 
              alignItems: 'center', 
              justifyContent: 'center',
              gap: '1rem',
              textAlign: 'center',
              animation: `popIn 0.5s ease forwards ${index * 0.1}s`,
              opacity: 0,
              transform: 'scale(0.9)'
            }}
          >
            <div style={{ 
              color: activeTab === 'software' ? 'var(--accent-primary)' : 'var(--accent-secondary)',
              background: 'rgba(0,0,0,0.03)',
              padding: '1rem',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              {skill.icon}
            </div>
            <h3 style={{ fontSize: '1.1rem', fontWeight: '500', fontFamily: 'var(--font-sans)', color: 'var(--text-primary)' }}>{skill.name}</h3>
          </div>
        ))}
      </div>

      <style>{`
        @keyframes popIn {
          0% { opacity: 0; transform: scale(0.9) translateY(20px); }
          100% { opacity: 1; transform: scale(1) translateY(0); }
        }
      `}</style>
    </section>
  );
};

export default Skills;
