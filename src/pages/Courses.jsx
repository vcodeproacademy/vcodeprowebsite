import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Calendar, Award, ArrowRight } from 'lucide-react';
import { coursesData } from '../data/coursesData';
import './Courses.css';

export default function Courses({ onOpenEnquiry }) {
  const [filter, setFilter] = useState('all');

  const categories = [
    { id: 'all', name: 'All Programs' },
    { id: 'dev', name: 'Development' },
    { id: 'qa', name: 'QA & Testing' },
    { id: 'ai', name: 'AI & Data Science' },
    { id: 'ops', name: 'DevOps & Cyber' }
  ];

  const getCourseCategory = (courseId) => {
    switch (courseId) {
      case 'python-full-stack':
        return 'dev';
      case 'software-testing':
        return 'qa';
      case 'artificial-intelligence':
        return 'ai';
      case 'digital-marketing':
        return 'marketing';
      case 'cloud-devops':
      case 'cyber-security':
        return 'ops';
      default:
        return 'all';
    }
  };

  const filteredCourses = filter === 'all' 
    ? coursesData 
    : coursesData.filter(course => {
        const cat = getCourseCategory(course.id);
        if (filter === 'marketing' && cat === 'marketing') return true;
        return cat === filter;
      });

  // Also include marketing category dynamic button if not in default mapping
  const activeCategories = [
    ...categories,
    { id: 'marketing', name: 'Growth Marketing' }
  ];

  return (
    <div className="courses-page">
      {/* Background Glowing Orbs */}
      <div className="glow-orb glow-orb-primary" style={{ top: '20%', left: '5%' }}></div>
      <div className="glow-orb glow-orb-secondary" style={{ top: '60%', right: '5%' }}></div>

      {/* Page Header */}
      <section className="courses-hero section">
        <div className="container text-center">
          <span className="section-tag">OUR PROGRAMS</span>
          <h1 className="courses-title">Professional Training Programs</h1>
          <p className="courses-subtitle">
            Industry-driven curricula engineered by active development leads. Learn advanced concepts, master modern tool suites, and build a career in technology.
          </p>
        </div>
      </section>

      {/* Filter Tabs */}
      <section className="filter-section">
        <div className="container filter-container">
          <div className="filter-tabs glass-panel">
            {activeCategories.map((cat) => (
              <button
                key={cat.id}
                className={`filter-tab ${filter === cat.id ? 'active' : ''}`}
                onClick={() => setFilter(cat.id)}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Courses List Grid */}
      <section className="courses-grid-section section">
        <div className="container courses-grid">
          {filteredCourses.map((course) => {
            const IconComp = course.icon;
            return (
              <div key={course.id} className="course-card-detailed glass-panel">
                <div className="course-head">
                  <div className="course-icon-box">
                    <IconComp size={24} />
                  </div>
                  <div className="course-tags">
                    <span className="course-duration-tag">
                      <Calendar size={14} />
                      <span>{course.duration}</span>
                    </span>
                    <span className="course-level-tag">{course.level}</span>
                  </div>
                </div>
                
                <div className="course-info">
                  <h2 className="course-name">{course.title}</h2>
                  <p className="course-desc">{course.overview}</p>
                  
                  <div className="tools-preview-container">
                    <span className="tools-preview-label">Key Tools:</span>
                    <div className="tools-preview-list">
                      {course.tools.slice(0, 4).map((tool, index) => (
                        <span key={index} className="tool-tag">{tool}</span>
                      ))}
                      {course.tools.length > 4 && (
                        <span className="tool-tag-more">+{course.tools.length - 4} more</span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="course-footer">
                  <div className="course-footer-meta">
                    <span className="course-eligibility-info">
                      <BookOpen size={14} />
                      <span>{course.eligibility}</span>
                    </span>
                  </div>
                  <div className="course-actions">
                    <Link to={`/courses/${course.id}`} className="btn btn-secondary flex-1">
                      <span>View Syllabus</span>
                      <ArrowRight size={14} />
                    </Link>
                    <button onClick={onOpenEnquiry} className="btn btn-primary flex-1">
                      Enroll / Enquire
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
