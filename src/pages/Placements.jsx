import React from 'react';
import { Award, ShieldCheck, Heart, User, Sparkles } from 'lucide-react';
import './Placements.css';

export default function Placements() {
  const statistics = [
    { value: "95%", label: "Placement Success Rate" },
    { value: "12 LPA", label: "Highest Package Offered" },
    { value: "4.5 LPA", label: "Average Salary Package" },
    { value: "150+", label: "Active Hiring Partners" }
  ];

  const studentStories = [
    {
      name: "Anjali Nair",
      course: "AI Integrated Software Testing",
      company: "Innovature Technologies",
      package: "5.8 LPA",
      quote: "The practical classes on Playwright and API Testing at VCODEPRO gave me immense confidence during my interview. The mock interview sessions prep was exact.",
      designation: "Associate QA Automation Engineer"
    },
    {
      name: "Rahul Sharma",
      course: "Python Full Stack Development",
      company: "KeyValue Software Systems",
      package: "6.2 LPA",
      quote: "Transitioning from civil engineering to web development was tough, but the mentor support and React labs at VCODEPRO bridged the gap. They helped me build my portfolio.",
      designation: "Full Stack Engineer"
    },
    {
      name: "Siddharth P.",
      course: "Digital Marketing & AI-Driven Growth",
      company: "Experion Technologies",
      package: "4.5 LPA",
      quote: "Highly structured digital marketing module. Mastered SEO audit metrics and actual Meta ad running setups. The AI integration tools are a huge asset.",
      designation: "PPC Executive"
    },
    {
      name: "Meera Krishnan",
      course: "Cloud Computing & DevOps",
      company: "UST Global",
      package: "7.5 LPA",
      quote: "Exceptional lab setups for Docker and Kubernetes. The Docker files and CI/CD project we built helped me clear the multi-round technical assessment.",
      designation: "Cloud DevOps Specialist"
    }
  ];

  const prepSteps = [
    {
      title: "Resume Engineering",
      desc: "We build applicant-tracking-system (ATS) friendly professional tech resumes highlighting your GitHub profile and core skills.",
      icon: ShieldCheck
    },
    {
      title: "Technical Mock Interviews",
      desc: "Conduct series of practice interviews with tech leads from various software companies to prep you for stress conditions.",
      icon: Award
    },
    {
      title: "LinkedIn Optimization",
      desc: "Optimize your professional social profiles to get discovered by recruiters and source outbound job offers.",
      icon: Sparkles
    },
    {
      title: "Internal Internships",
      desc: "Top performers get access to real client internship modules through our parent firm VCODE TECHNOLOGIES.",
      icon: Heart
    }
  ];

  return (
    <div className="placements-page">
      {/* Background Glowing Orbs */}
      <div className="glow-orb glow-orb-primary" style={{ top: '15%', left: '10%' }}></div>
      <div className="glow-orb glow-orb-secondary" style={{ top: '55%', right: '5%' }}></div>

      {/* Hero Header */}
      <section className="placements-hero section">
        <div className="container text-center">
          <span className="section-tag">SUCCESS AT WORK</span>
          <h1 className="placements-title">Our Placement Track Record</h1>
          <p className="placements-subtitle">
            We measure our success by the careers we build. Through dedicated mentoring, our students have successfully transitioned into top IT brands.
          </p>
        </div>
      </section>

      {/* Stats Counter Row */}
      <section className="placement-stats-section">
        <div className="container stats-row-grid">
          {statistics.map((stat, idx) => (
            <div key={idx} className="placement-stat-card glass-panel">
              <span className="p-stat-val">{stat.value}</span>
              <span className="p-stat-label">{stat.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Student Success Stories */}
      <section className="stories-section section">
        <div className="container">
          <div className="section-header text-center">
            <span className="section-tag">TESTIMONIALS</span>
            <h2 className="section-title">Alumni Success Stories</h2>
            <p className="section-desc">Hear directly from graduates who transitioned into professional tech roles through our academy.</p>
          </div>

          <div className="stories-grid">
            {studentStories.map((story, idx) => (
              <div key={idx} className="story-card glass-panel">
                <div className="story-header">
                  <div className="story-avatar">
                    <User size={20} className="avatar-icon" />
                  </div>
                  <div className="story-meta">
                    <h3 className="story-student-name">{story.name}</h3>
                    <span className="story-course">{story.course}</span>
                  </div>
                </div>
                <blockquote className="story-quote">
                  "{story.quote}"
                </blockquote>
                <div className="story-placement-info">
                  <span className="placement-label">Placed At:</span>
                  <div className="placement-placement">
                    <span className="placed-company">{story.company}</span>
                    <span className="placed-package">({story.package})</span>
                  </div>
                  <span className="placed-role">{story.designation}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Placement Preparation Roadmap */}
      <section className="prep-section section">
        <div className="container">
          <div className="section-header text-center">
            <span className="section-tag">THE PROCESS</span>
            <h2 className="section-title">How We Prep You for Jobs</h2>
            <p className="section-desc">Our placement cell works side-by-side with you to ensure your portfolio stands out in the pile.</p>
          </div>

          <div className="prep-grid">
            {prepSteps.map((step, idx) => {
              const IconComp = step.icon;
              return (
                <div key={idx} className="prep-card glass-panel">
                  <div className="prep-icon-box">
                    <IconComp size={24} />
                  </div>
                  <h3 className="prep-card-title">{step.title}</h3>
                  <p className="prep-card-desc">{step.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
