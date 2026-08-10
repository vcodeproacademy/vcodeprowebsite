import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, Users, Laptop, Award, ShieldAlert, 
  HelpCircle, ChevronDown, Check, Star, PlayCircle 
} from 'lucide-react';
import { coursesData } from '../data/coursesData';
import './Home.css';

export default function Home({ onOpenEnquiry }) {
  const [activeFaq, setActiveFaq] = useState(null);

  const toggleFaq = (index) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  const whyChooseUsData = [
    {
      title: "Industry Experts",
      desc: "Learn from working professionals with 10+ years of active development experience.",
      icon: Users,
    },
    {
      title: "Live Projects",
      desc: "Work on real client projects during training to build actual portfolio experience.",
      icon: Laptop,
    },
    {
      title: "Placement Assistance",
      desc: "Dedicated placement cell with resume building, mock interviews, and reference programs.",
      icon: Award,
    },
    {
      title: "AI-Powered Learning",
      desc: "Integrate generative AI tools in your workflow (GitHub Copilot, ChatGPT, Playwright).",
      icon: Check,
    },
    {
      title: "Practical Labs",
      desc: "100% hands-on learning with coding sandboxes, mock ads campaigns, and ethical hacking labs.",
      icon: ShieldAlert,
    },
    {
      title: "Lifetime Support",
      desc: "Access our student discussion forum and receive career support even after graduating.",
      icon: Star,
    }
  ];

  const faqData = [
    {
      q: "What are the eligibility criteria for joining VCODEPRO Academy?",
      a: "Eligibility varies by course. Our Digital Marketing programs accept students from any stream who have cleared 10+2. Tech courses like Python Full Stack, Cloud/DevOps, and Software Testing are ideal for graduates, final-year students, or working professionals aiming for a career transition."
    },
    {
      q: "Do you offer placement assistance?",
      a: "Yes! We provide 100% placement support, which includes structured resume engineering, LinkedIn optimization guides, mock interviews with actual technical leads, and exclusive internship drives through our parent company, VCODE TECHNOLOGIES, and partners."
    },
    {
      q: "Are the classes available online or offline?",
      a: "We offer both interactive online classes and immersive classroom training at our labs in Kerala. Online classes feature live, instructor-led sessions with recorded backup access, interactive coding sandboxes, and dedicated Q&A slots."
    },
    {
      q: "Is there an option to pay fees in installments?",
      a: "Absolutely. To make learning accessible, we support flexible payment schedules, allowing you to split the course fee into easy monthly installments. Get in touch with our career advisor to know the specific plan details."
    },
    {
      q: "Do I get a certificate upon course completion?",
      a: "Yes. Every student who successfully finishes the coursework, completes their Capstone project, and clears the evaluation exam is awarded a globally recognized Course Completion Certificate from VCODEPRO Academy."
    }
  ];

  const hiringPartners = [
    "Amazon", "TCS", "Infosys", "Cognizant", "Wipro", "UST Global", 
    "Vcode Technologies", "KeyValue", "Experion", "Innovature"
  ];

  return (
    <div className="home-page">
      {/* Background Glowing Orbs */}
      <div className="glow-orb glow-orb-primary" style={{ top: '10%', left: '5%' }}></div>
      <div className="glow-orb glow-orb-secondary" style={{ top: '35%', right: '5%' }}></div>

      {/* Hero Section */}
      <header className="hero-section section">
        <div className="container hero-grid">
          <div className="hero-content">
            <span className="hero-tag">VCODEPRO ACADEMY</span>
            <h1 className="hero-title">
              Learn Today's Skills.<br />
              <span className="gradient-text">Build Tomorrow's Career.</span>
            </h1>
            <p className="hero-desc">
              Accelerate your professional growth with cutting-edge IT training. Developed by industry leaders at VCODE Technologies, our programs embed AI-driven tooling to ensure you stay ahead in today's rapid job market.
            </p>
            <div className="hero-ctas">
              <Link to="/courses" className="btn btn-primary">
                <span>Explore Courses</span>
                <ArrowRight size={16} />
              </Link>
              <button onClick={onOpenEnquiry} className="btn btn-secondary">
                <span>Free Career Consultation</span>
              </button>
            </div>
          </div>
          <div className="hero-graphics-container">
            <div className="hero-card-mesh glass-panel animate-float">
              <div className="mesh-header">
                <span className="mesh-circle red"></span>
                <span className="mesh-circle yellow"></span>
                <span className="mesh-circle green"></span>
                <span className="mesh-title">vcodepro-terminal.sh</span>
              </div>
              <div className="mesh-body">
                <p className="cmd-text"><span className="cmd-prompt">$</span> npm run start-career</p>
                <p className="cmd-output success">&gt; Loading industry-oriented modules...</p>
                <p className="cmd-output">&gt; Fetching Playwright, React, AWS, GenAI, and SEO tracks.</p>
                <p className="cmd-output success">&gt; 100% Ready for Kerala tech placements.</p>
                <p className="cmd-prompt animate-pulse">$ █</p>
              </div>
            </div>
            <div className="badge-overlay placement-badge glass-panel">
              <Star className="badge-icon" size={20} />
              <div className="badge-details">
                <span className="badge-title">100% Support</span>
                <span className="badge-subtitle">Placement & Internships</span>
              </div>
            </div>
            <div className="badge-overlay review-badge glass-panel">
              <div className="star-rating">
                <Star size={14} fill="#eab308" color="#eab308" />
                <Star size={14} fill="#eab308" color="#eab308" />
                <Star size={14} fill="#eab308" color="#eab308" />
                <Star size={14} fill="#eab308" color="#eab308" />
                <Star size={14} fill="#eab308" color="#eab308" />
              </div>
              <span className="rating-desc">4.9/5 Google Rating</span>
            </div>
          </div>
        </div>
      </header>

      {/* Partners Ticker */}
      <section className="partners-section">
        <div className="container">
          <p className="partners-intro">Our Alumni Work at Leading Enterprises</p>
          <div className="ticker-container">
            <div className="ticker-track">
              {hiringPartners.concat(hiringPartners).map((partner, idx) => (
                <div key={idx} className="ticker-item">
                  <span className="partner-logo">{partner}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="why-choose-section section">
        <div className="container">
          <div className="section-header text-center">
            <span className="section-tag">ADVANTAGES</span>
            <h2 className="section-title">Why Choose VCODEPRO Academy?</h2>
            <p className="section-desc">
              We design our educational methods around high-impact, practical experience. We do not just teach syllabus definitions; we build engineering mindsets.
            </p>
          </div>
          <div className="why-grid">
            {whyChooseUsData.map((item, index) => {
              const IconComp = item.icon;
              return (
                <div key={index} className="why-card glass-panel">
                  <div className="why-icon-box">
                    <IconComp size={24} />
                  </div>
                  <h3 className="why-card-title">{item.title}</h3>
                  <p className="why-card-desc">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Learning Experience Gallery Section */}
      <section className="learning-gallery-section section">
        <div className="container">
          <div className="section-header text-center">
            <span className="section-tag">LEARNING ENVIRONMENT</span>
            <h2 className="section-title">Flexible Learning Infrastructure</h2>
            <p className="section-desc">
              Whether you prefer attending classes from home or getting hands-on experience inside our state-of-the-art labs in Kakkanad, we provide the perfect infrastructure.
            </p>
          </div>
          
          <div className="learning-gallery-grid">
            {/* Card 1: Online */}
            <div className="gallery-card glass-panel">
              <div className="gallery-img-container">
                <img src="/students_online.jpg" alt="Online Coding Classroom" className="gallery-img" />
                <div className="gallery-img-overlay">
                  <span className="gallery-badge">ONLINE CLASSES</span>
                </div>
              </div>
              <div className="gallery-info">
                <h3 className="gallery-info-title">Interactive Virtual Classrooms</h3>
                <p className="gallery-info-desc">
                  Learn live from active tech leads. Features fully interactive coding sandboxes, real-time screen-sharing, instant Slack/WhatsApp Q&A boards, and session recordings backup.
                </p>
              </div>
            </div>

            {/* Card 2: Offline */}
            <div className="gallery-card glass-panel">
              <div className="gallery-img-container">
                <img src="/students_learning.jpg" alt="Offline Classroom Lab" className="gallery-img" />
                <div className="gallery-img-overlay">
                  <span className="gallery-badge">CAMPUS LABS</span>
                </div>
              </div>
              <div className="gallery-info">
                <h3 className="gallery-info-title">Kakkanad Coding & Incubation Lab</h3>
                <p className="gallery-info-desc">
                  Work directly on live client systems at our modern classroom labs. Sit face-to-face with mentors, join mock hackathons, and optimize your developer workflow alongside peers.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Courses */}
      <section className="featured-courses-section section">
        <div className="container">
          <div className="section-header flex-between">
            <div>
              <span className="section-tag">POPULAR PROGRAMS</span>
              <h2 className="section-title">Showcasing Flagship Courses</h2>
            </div>
            <Link to="/courses" className="btn btn-secondary header-btn">
              <span>View All Courses</span>
              <ArrowRight size={14} />
            </Link>
          </div>
          
          <div className="grid-cols-responsive">
            {coursesData.slice(0, 3).map((course) => {
              const IconComp = course.icon;
              return (
                <div key={course.id} className="course-card glass-panel">
                  <div className="course-card-head">
                    <div className="course-icon-container">
                      <IconComp size={24} />
                    </div>
                    <span className="course-duration">{course.duration}</span>
                  </div>
                  <h3 className="course-card-title">{course.title}</h3>
                  <p className="course-card-desc">{course.overview}</p>
                  <div className="course-card-meta">
                    <span className="course-level-tag">{course.level}</span>
                  </div>
                  <div className="course-card-actions">
                    <Link to={`/courses/${course.id}`} className="btn btn-secondary w-full">
                      Learn More
                    </Link>
                    <button onClick={onOpenEnquiry} className="btn btn-primary w-full">
                      Enroll Now
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Placement Statistics Banner */}
      <section className="stats-section section">
        <div className="container stats-container glass-panel">
          <div className="stats-header">
            <h2 className="stats-title">VCODEPRO Placement Support</h2>
            <p className="stats-desc">Our students receive comprehensive training and mock exercises to land their dream job.</p>
          </div>
          <div className="stats-grid">
            <div className="stat-card">
              <span className="stat-num">95%</span>
              <span className="stat-label">Placement Success Rate</span>
            </div>
            <div className="stat-card">
              <span className="stat-num">12 LPA</span>
              <span className="stat-label">Highest Package Offered</span>
            </div>
            <div className="stat-card">
              <span className="stat-num">4.5 LPA</span>
              <span className="stat-label">Average CTC</span>
            </div>
            <div className="stat-card">
              <span className="stat-num">150+</span>
              <span className="stat-label">Active Hiring Partners</span>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="faq-section section">
        <div className="container">
          <div className="section-header text-center">
            <span className="section-tag">QUESTIONS & ANSWERS</span>
            <h2 className="section-title">Frequently Asked Questions</h2>
            <p className="section-desc">Got questions about admissions, fees, or certifications? We have answers.</p>
          </div>

          <div className="faq-list">
            {faqData.map((faq, index) => (
              <div 
                key={index} 
                className={`faq-item glass-panel ${activeFaq === index ? 'active' : ''}`}
                onClick={() => toggleFaq(index)}
              >
                <div className="faq-question">
                  <h3 className="faq-q-text">{faq.q}</h3>
                  <ChevronDown className="faq-arrow" size={20} />
                </div>
                <div className="faq-answer">
                  <p className="faq-a-text">{faq.a}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Conversion Banner */}
      <section className="cta-banner-section section">
        <div className="container cta-container glass-panel">
          <div className="cta-banner-content">
            <h2 className="cta-banner-title">Ready to Kickstart Your Career in Tech?</h2>
            <p className="cta-banner-desc">Book your seat today for our free 1-on-1 career consultation class. Our admissions office is ready to guide you.</p>
            <div className="cta-banner-buttons">
              <button onClick={onOpenEnquiry} className="btn btn-primary">
                <span>Book Free Class</span>
                <PlayCircle size={18} />
              </button>
              <a href="tel:+916282359553" className="btn btn-secondary">
                <span>Call Admissions</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
