import React from 'react';
import { Link } from 'react-router-dom';
import { 
  GraduationCap, Phone, Mail, MapPin, ArrowUpRight 
} from 'lucide-react';
import './Footer.css';

export default function Footer({ onOpenEnquiry }) {
  const currentYear = new Date().getFullYear();

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="container footer-grid">
        {/* Column 1: Brand Info */}
        <div className="footer-col brand-col">
          <Link to="/" className="footer-brand" onClick={handleScrollToTop}>
            <div className="brand-logo-container">
              <GraduationCap className="brand-icon" size={28} />
            </div>
            <span className="brand-text">
              VCODEPRO<span className="accent-text"> ACADEMY</span>
            </span>
          </Link>
          <p className="brand-desc">
            VCODEPRO Academy, an initiative by VCODE TECHNOLOGIES, delivers industry-oriented IT training programs to bridge the gap between academia and professional careers.
          </p>
          <div className="social-links">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="social-icon-btn" aria-label="Facebook">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
            </a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="social-icon-btn" aria-label="Instagram">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="social-icon-btn" aria-label="LinkedIn">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
            </a>
            <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="social-icon-btn" aria-label="YouTube">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"></path><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon></svg>
            </a>
          </div>
        </div>

        {/* Column 2: Popular Courses */}
        <div className="footer-col">
          <h3 className="footer-title">Popular Programs</h3>
          <ul className="footer-links-list">
            <li>
              <Link to="/courses/digital-marketing" className="footer-link">
                Digital Marketing & SEO
              </Link>
            </li>
            <li>
              <Link to="/courses/software-testing" className="footer-link">
                AI Integrated Software Testing
              </Link>
            </li>
            <li>
              <Link to="/courses/python-full-stack" className="footer-link">
                Python Full Stack Development
              </Link>
            </li>
            <li>
              <Link to="/courses/artificial-intelligence" className="footer-link">
                Artificial Intelligence & GenAI
              </Link>
            </li>
            <li>
              <Link to="/courses/cloud-devops" className="footer-link">
                Cloud Computing & DevOps
              </Link>
            </li>
            <li>
              <Link to="/courses/cyber-security" className="footer-link">
                Cyber Security & Ethical Hacking
              </Link>
            </li>
          </ul>
        </div>

        {/* Column 3: Quick Navigation */}
        <div className="footer-col">
          <h3 className="footer-title">Quick Links</h3>
          <ul className="footer-links-list">
            <li>
              <Link to="/about" className="footer-link" onClick={handleScrollToTop}>
                About Us
              </Link>
            </li>
            <li>
              <Link to="/placements" className="footer-link" onClick={handleScrollToTop}>
                Success Stories
              </Link>
            </li>
            <li>
              <Link to="/blog" className="footer-link" onClick={handleScrollToTop}>
                Blog & News
              </Link>
            </li>
            <li>
              <Link to="/contact" className="footer-link" onClick={handleScrollToTop}>
                Contact & Support
              </Link>
            </li>
            <li>
              <button onClick={onOpenEnquiry} className="footer-link-btn">
                Free Consultation <ArrowUpRight size={14} />
              </button>
            </li>
          </ul>
        </div>

        {/* Column 4: Contact Info */}
        <div className="footer-col contact-col">
          <h3 className="footer-title">Get in Touch</h3>
          <div className="contact-item">
            <MapPin size={22} className="contact-icon" />
            <span className="contact-text">VCODEPRO ACADEMY, Kc Arcade, P.O, CSEZ, Kakkanad, Kerala 682037</span>
          </div>
          <div className="contact-item">
            <Phone size={18} className="contact-icon" />
            <a href="tel:+916282359553" className="contact-text contact-link">+91 6282 359 553</a>
          </div>
          <div className="contact-item">
            <Mail size={18} className="contact-icon" />
            <a href="mailto:info@vcodeproacademy.com" className="contact-text contact-link">info@vcodeproacademy.com</a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container bottom-container">
          <p className="copy-text">
            &copy; {currentYear} VCODEPRO Academy. Created and Powered by VCODE TECHNOLOGIES.
          </p>
          <div className="bottom-links">
            <Link to="/privacy" className="bottom-link">Privacy Policy</Link>
            <Link to="/terms" className="bottom-link">Terms & Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
