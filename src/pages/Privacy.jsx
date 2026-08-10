import React from 'react';
import './Legal.css';

export default function Privacy() {
  const lastUpdated = "August 10, 2026";

  return (
    <div className="legal-page">
      <div className="glow-orb glow-orb-primary" style={{ top: '20%', right: '10%' }}></div>
      
      <section className="legal-hero section">
        <div className="container text-center">
          <span className="section-tag">LEGAL</span>
          <h1 className="legal-title">Privacy Policy</h1>
          <p className="legal-subtitle">Last updated: {lastUpdated}</p>
        </div>
      </section>

      <section className="legal-body section">
        <div className="container legal-container glass-panel">
          <div className="legal-content">
            <h2>1. Introduction</h2>
            <p>
              Welcome to **VCODEPRO Academy** (vcodeproacademy.com), an initiative managed by **VCODE TECHNOLOGIES**. We are committed to protecting your personal information and your right to privacy. If you have any questions or concerns about our policy, or our practices with regards to your personal info, please contact us at info@vcodeproacademy.com.
            </p>

            <h2>2. Information We Collect</h2>
            <p>
              We collect personal information that you voluntarily provide to us when expressing an interest in obtaining info about us or our courses, subscribing to newsletters, or when filling out consultation forms.
            </p>
            <ul>
              <li><strong>Personal Data:</strong> Name, Email Address, Mobile Phone Number, and details about your course interests.</li>
              <li><strong>Log Data:</strong> Browser type, operating system, IP address, page views, and timestamps when you visit our website.</li>
            </ul>

            <h2>3. How We Use Your Information</h2>
            <p>
              We use personal information collected via our website for a variety of business purposes described below:
            </p>
            <ul>
              <li>To facilitate student admissions and handle course enquiry submissions.</li>
              <li>To coordinate 1-on-1 career consultation calls.</li>
              <li>To send administrative details, newsletter updates, or marketing campaigns (you can opt-out at any time).</li>
              <li>To comply with legal obligations or ensure site security.</li>
            </ul>

            <h2>4. Data Storage and Google Sheets Integration</h2>
            <p>
              Lead form submissions are securely routed to private spreadsheets stored on **Google Sheets** using Google Apps Script integrations. We implement strict internal access rules so that only authorized admissions officers can view your telephone number or details.
            </p>

            <h2>5. Third-Party Services</h2>
            <p>
              We may utilize third-party analytics (like Google Analytics) or integrations (like WhatsApp redirects) to monitor site traffic or support chat flows. These third parties have their own privacy policies. We encourage you to review them.
            </p>

            <h2>6. Your Rights</h2>
            <p>
              You have the right to request the deletion or correction of your contact details from our active sheets database at any time. Simply write to us at info@vcodeproacademy.com, and we will fulfill your request within 48 hours.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
