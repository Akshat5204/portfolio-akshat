import React from 'react';
import { ExternalLink, Github, Target, Lightbulb, TrendingUp } from 'lucide-react';

const Projects = () => {
  const projects = [
    {
      title: "University Vehicle Tracker",
      tech: ["OCR", "YOLO", "Python"],
      problem: "Manual logging and driver tracking were slow, error-prone, and created security gaps.",
      solution: "Implemented OCR-based license plate recognition and YOLO algorithms for real-time driver identification.",
      impact: "Automated attendance marking and enabled real-time monitoring, significantly enhancing campus security.",
      highlight: "var(--accent-primary)",
      link: "https://github.com/Akshat5204/University-Vehicle-Tracker" // Replace with actual repository URL
    },
    {
      title: "Stock Market Sentiment Analyzer",
      tech: ["Streamlit", "NLP", "Full Stack"],
      problem: "Lack of interactive platforms for analyzing stock performance alongside financial news sentiment.",
      solution: "Developed a Streamlit platform integrating live market data with NLP-driven sentiment analysis.",
      impact: "Enabled data-driven investment insights and improved decision-making efficiency for users.",
      highlight: "var(--accent-secondary)",
      link: "https://stock-market-sentiment-analyzer-e9vuz5mjck9zy94hidqfpq.streamlit.app/" // Replace with actual repository URL
    },
    {
      title: "Credit Risk Modeling",
      tech: ["Machine Learning", "Streamlit", "Classification"],
      problem: "Financial institutions struggle to accurately assess creditworthiness and predict loan defaults.",
      solution: "Built a ML classification system with a modular architecture for data validation and error handling.",
      impact: "Improved risk evaluation accuracy and decision-making efficiency via an interactive dashboard.",
      highlight: "var(--accent-tertiary)",
      link: "https://credriskmodelling.streamlit.app/" // Replace with actual repository URL
    }
  ];

  return (
    <section id="projects" style={{ padding: '6rem 2rem', maxWidth: '1200px', margin: '0 auto' }}>
      <h2 style={{ fontSize: '2.5rem', marginBottom: '3rem', textAlign: 'center', color: 'var(--text-primary)' }}>
        Featured <span style={{ color: 'var(--accent-primary)', fontWeight: '800' }}>Projects</span>
      </h2>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2rem' }}>
        {projects.map((project) => (
          <div
            key={project.title}
            className="glass-card"
            style={{
              padding: '2rem',
              display: 'flex',
              flexDirection: 'column',
              position: 'relative',
              overflow: 'hidden'
            }}
          >
            {/* Top Accent Line */}
            <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '4px', background: project.highlight }}></div>

            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', alignItems: 'flex-start' }}>
              <h3 style={{ fontSize: '1.4rem', color: 'var(--text-primary)', marginTop: 0 }}>{project.title}</h3>
              <div style={{ display: 'flex', gap: '0.75rem', color: 'var(--text-secondary)', alignItems: 'center' }}>
                <a href={project.link} target="_blank" rel="noopener noreferrer" style={{ color: 'inherit', display: 'flex', alignItems: 'center' }}>
                  <ExternalLink size={20} cursor="pointer" />
                </a>
              </div>
            </div>

            {/* Tech Tags */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1.5rem' }}>
              {project.tech.map((tech) => (
                <span key={tech} style={{ fontSize: '0.75rem', padding: '0.3rem 0.6rem', background: 'rgba(0,0,0,0.04)', border: '1px solid rgba(0,0,0,0.05)', borderRadius: '4px', color: 'var(--text-secondary)', fontWeight: '500' }}>
                  {tech}
                </span>
              ))}
            </div>

            {/* Problem-Solution-Impact List */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div style={{ display: 'flex', gap: '0.75rem' }}>
                <Target size={18} color="var(--text-secondary)" />
                <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>{project.problem}</p>
              </div>
              <div style={{ display: 'flex', gap: '0.75rem' }}>
                <Lightbulb size={18} color={project.highlight} />
                <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>{project.solution}</p>
              </div>
              <div style={{ display: 'flex', gap: '0.75rem' }}>
                <TrendingUp size={18} color="#2ba745" />
                <p style={{ fontSize: '0.9rem', color: 'var(--text-primary)', fontWeight: 'bold' }}>{project.impact}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;