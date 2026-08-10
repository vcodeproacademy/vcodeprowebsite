import React from 'react';
import { Target, Eye, ShieldAlert, Award, Star, Compass } from 'lucide-react';
import './About.css';

export default function About() {
  const coreValues = [
    {
      title: "Practical-First Approach",
      desc: "We focus 100% on live labs and actual coding. No slide-based memorization.",
      icon: Target
    },
    {
      title: "AI Integration",
      desc: "We teach you how to write code, test suites, and growth campaigns alongside AI assistants.",
      icon: Compass
    },
    {
      title: "Industry Credibility",
      desc: "Developed and backed by VCODE Technologies, a premier software development house.",
      icon: Award
    },
    {
      title: "Continuous Mentorship",
      desc: "Gain lifetime access to code reviews and career transition assistance even after graduation.",
      icon: Star
    }
  ];

  return (
    <div className="about-page">
      {/* Background Glowing Orbs */}
      <div className="glow-orb glow-orb-primary" style={{ top: '15%', right: '10%' }}></div>
      <div className="glow-orb glow-orb-secondary" style={{ top: '50%', left: '5%' }}></div>

      {/* Hero Header */}
      <section className="about-hero section">
        <div className="container text-center">
          <span className="section-tag">WHO WE ARE</span>
          <h1 className="about-title">Bridging the Gap Between<br /><span className="gradient-text">Learning and Careers</span></h1>
          <p className="about-subtitle">
            VCODEPRO Academy is a professional educational institute launched by VCODE TECHNOLOGIES to train students in real-world software engineering, testing, and modern marketing.
          </p>
        </div>
      </section>

      {/* Mission & Vision Grid */}
      <section className="mission-vision-section section">
        <div className="container mission-vision-grid">
          <div className="mv-card glass-panel">
            <div className="mv-icon-box primary">
              <Target size={28} />
            </div>
            <h2 className="mv-card-title">Our Mission</h2>
            <p className="mv-card-desc">
              To empower students with career-ready capabilities by providing hands-on training, industry exposure, and mastery over cutting-edge tools. We strive to turn graduates into production-ready professionals from day one.
            </p>
          </div>

          <div className="mv-card glass-panel">
            <div className="mv-icon-box secondary">
              <Eye size={28} />
            </div>
            <h2 className="mv-card-title">Our Vision</h2>
            <p className="mv-card-desc">
              To build a premier tech training ecosystems where innovation matches academic learning. We envision a future where high-quality technical education is accessible, practical, and directly aligned with the global IT industry.
            </p>
          </div>
        </div>
      </section>

      {/* Founder Message */}
      <section className="founder-section section">
        <div className="container founder-grid">
          <div className="founder-graphics">
            <div className="founder-frame glass-panel">
              {/* Fallback SVG for founder portrait */}
              <svg className="founder-svg" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <linearGradient id="avatar-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#6366f1" />
                    <stop offset="100%" stopColor="#06b6d4" />
                  </linearGradient>
                </defs>
                <circle cx="50" cy="50" r="40" fill="url(#avatar-grad)" opacity="0.15" />
                <path d="M50 25C41.7157 25 35 31.7157 35 40C35 48.2843 41.7157 55 50 55C58.2843 55 65 48.2843 65 40C65 31.7157 58.2843 25 50 25Z" fill="url(#avatar-grad)" />
                <path d="M20 80C20 66.1929 33.4315 55 50 55C66.5685 55 80 66.1929 80 80C80 82.2091 78.2091 84 76 84H24C21.7909 84 20 82.2091 20 80Z" fill="url(#avatar-grad)" />
              </svg>
            </div>
            <div className="founder-badge glass-panel">
              <span className="badge-name">Director & Founder</span>
              <span className="badge-firm">VCODE TECHNOLOGIES</span>
            </div>
          </div>
          
          <div className="founder-content">
            <span className="section-tag">LEADERSHIP MESSAGE</span>
            <h2 className="founder-title">A Message From Our Founder</h2>
            <blockquote className="founder-quote">
              "The current academic curriculum often lags behind the fast-evolving tech world. At VCODEPRO Academy, we do not teach templates; we make developers, QA leads, and digital marketers solve actual problems. We train you with the exact tools we use to build systems for our global clients."
            </blockquote>
            <div className="founder-meta">
              <span className="founder-name">Executive Team Lead</span>
              <span className="founder-title-text">VCODE TECHNOLOGIES & VCODEPRO Academy</span>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values Section */}
      <section className="values-section section">
        <div className="container">
          <div className="section-header text-center">
            <span className="section-tag">OUR VALUES</span>
            <h2 className="section-title">The Principles We Live By</h2>
            <p className="section-desc">We structure our educational models to produce high-value technical experts who can make an impact on any tech team.</p>
          </div>

          <div className="values-grid">
            {coreValues.map((value, idx) => {
              const IconComp = value.icon;
              return (
                <div key={idx} className="value-card glass-panel">
                  <div className="value-icon-wrapper">
                    <IconComp size={24} />
                  </div>
                  <h3 className="value-title">{value.title}</h3>
                  <p className="value-desc">{value.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
