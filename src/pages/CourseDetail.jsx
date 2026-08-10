import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  ArrowLeft, Calendar, UserCheck, Award, 
  ChevronRight, Wrench, Briefcase, Plus, Minus, Download 
} from 'lucide-react';
import { coursesData } from '../data/coursesData';
import './CourseDetail.css';

export default function CourseDetail({ onOpenEnquiry }) {
  const { id } = useParams();
  const course = coursesData.find(c => c.id === id);
  const [activeWeek, setActiveWeek] = useState(0);

  if (!course) {
    return (
      <div className="container not-found-section section text-center">
        <h2 className="not-found-title">Course Not Found</h2>
        <p className="not-found-desc">We couldn't find the syllabus or training program you are looking for.</p>
        <Link to="/courses" className="btn btn-primary">
          <ArrowLeft size={16} />
          <span>Back to Courses</span>
        </Link>
      </div>
    );
  }

  const IconComp = course.icon;

  const toggleWeek = (index) => {
    setActiveWeek(activeWeek === index ? null : index);
  };

  return (
    <div className="course-detail-page">
      {/* Background Glowing Orbs */}
      <div className="glow-orb glow-orb-primary" style={{ top: '15%', left: '5%' }}></div>
      <div className="glow-orb glow-orb-secondary" style={{ top: '50%', right: '5%' }}></div>

      {/* Breadcrumb & Navigation */}
      <div className="container breadcrumb-container">
        <Link to="/courses" className="back-link">
          <ArrowLeft size={16} />
          <span>Back to all courses</span>
        </Link>
      </div>

      {/* Course Detail Hero Header */}
      <header className="course-detail-hero section">
        <div className="container hero-detail-grid">
          <div className="detail-hero-info">
            <div className="detail-brand-badge">
              <IconComp size={20} className="detail-badge-icon" />
              <span>VCODEPRO SPECIALIZATION</span>
            </div>
            <h1 className="detail-course-title">{course.title}</h1>
            <p className="detail-course-desc">{course.overview}</p>
            
            <div className="detail-meta-row">
              <div className="meta-item">
                <Calendar size={18} className="meta-icon" />
                <div className="meta-text">
                  <span className="meta-label">Duration</span>
                  <span className="meta-value">{course.duration}</span>
                </div>
              </div>
              <div className="meta-item">
                <UserCheck size={18} className="meta-icon" />
                <div className="meta-text">
                  <span className="meta-label">Eligibility</span>
                  <span className="meta-value">{course.eligibility}</span>
                </div>
              </div>
              <div className="meta-item">
                <Award size={18} className="meta-icon" />
                <div className="meta-text">
                  <span className="meta-label">Level</span>
                  <span className="meta-value">{course.level}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="detail-hero-cta-card glass-panel">
            <span className="cta-card-tag">FEES & ENROLLMENT</span>
            <div className="price-row">
              <span className="course-price">{course.fees}</span>
              <span className="price-term">Total Course Fee</span>
            </div>
            <p className="cta-card-desc">Flexible installment option available. Get custom pricing details or free syllabus download.</p>
            <div className="cta-card-buttons">
              <button onClick={() => onOpenEnquiry(course.shortTitle)} className="btn btn-primary w-full">
                Apply / Enroll Now
              </button>
              <button onClick={() => onOpenEnquiry(course.shortTitle)} className="btn btn-secondary w-full">
                <Download size={16} />
                <span>Download Detailed Syllabus</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Curriculum & Detail Body */}
      <section className="detail-body-section section">
        <div className="container detail-body-grid">
          {/* Left Column: Curriculum */}
          <div className="detail-curriculum-container">
            <h2 className="detail-section-title">Course Curriculum</h2>
            <p className="detail-section-desc">Our detailed modules are built from basic foundations to expert workflows.</p>
            
            <div className="curriculum-list">
              {course.curriculum.map((module, idx) => (
                <div 
                  key={idx} 
                  className={`curriculum-item glass-panel ${activeWeek === idx ? 'active' : ''}`}
                >
                  <div className="curriculum-item-header" onClick={() => toggleWeek(idx)}>
                    <div className="curr-header-left">
                      <span className="curr-week-num">{module.week}</span>
                      <h3 className="curr-module-title">{module.title}</h3>
                    </div>
                    <div className="curr-header-arrow">
                      {activeWeek === idx ? <Minus size={18} /> : <Plus size={18} />}
                    </div>
                  </div>
                  
                  <div className="curriculum-item-body">
                    <ul className="curr-topics-list">
                      {module.topics.map((topic, tIdx) => (
                        <li key={tIdx} className="curr-topic-li">
                          <ChevronRight size={14} className="curr-li-icon" />
                          <span>{topic}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Sidebar Tools and Career */}
          <div className="detail-sidebar-container">
            {/* Sidebar Box 1: Tools Covered */}
            <div className="sidebar-box glass-panel">
              <div className="sidebar-title-row">
                <Wrench size={18} className="sidebar-title-icon" />
                <h3 className="sidebar-box-title">Tools Covered</h3>
              </div>
              <div className="sidebar-tools-grid">
                {course.tools.map((tool, index) => (
                  <span key={index} className="sidebar-tool-tag">{tool}</span>
                ))}
              </div>
            </div>

            {/* Sidebar Box 2: Career Paths */}
            <div className="sidebar-box glass-panel">
              <div className="sidebar-title-row">
                <Briefcase size={18} className="sidebar-title-icon" />
                <h3 className="sidebar-box-title">Career Opportunities</h3>
              </div>
              <ul className="sidebar-career-list">
                {course.careerOpportunities.map((job, idx) => (
                  <li key={idx} className="sidebar-career-item">
                    <ChevronRight size={14} className="sidebar-career-icon" />
                    <span>{job}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Sidebar Box 3: Certificate Accreditation */}
            <div className="sidebar-box glass-panel certificate-box">
              <Award size={36} className="cert-box-icon" />
              <h3 className="sidebar-box-title">Course Certificate</h3>
              <p className="cert-box-desc">Receive a verified course completion certificate backed by **VCODE TECHNOLOGIES** to boost your resume credibility.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
