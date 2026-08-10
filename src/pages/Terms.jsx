import React from 'react';
import './Legal.css';

export default function Terms() {
  const lastUpdated = "August 10, 2026";

  return (
    <div className="legal-page">
      <div className="glow-orb glow-orb-secondary" style={{ top: '20%', left: '10%' }}></div>
      
      <section className="legal-hero section">
        <div className="container text-center">
          <span className="section-tag">LEGAL</span>
          <h1 className="legal-title">Terms & Conditions</h1>
          <p className="legal-subtitle">Last updated: {lastUpdated}</p>
        </div>
      </section>

      <section className="legal-body section">
        <div className="container legal-container glass-panel">
          <div className="legal-content">
            <h2>1. Agreement to Terms</h2>
            <p>
              By accessing the **VCODEPRO Academy** website (vcodeproacademy.com), you agree to be bound by these Terms and Conditions. If you do not agree with any of these terms, you are prohibited from using or accessing this site.
            </p>

            <h2>2. Course Enrollments & Admissions</h2>
            <p>
              Submitting a form on this site does not guarantee admission. Admissions are confirmed only after verification of eligibility criteria, payment of registration fees, and execution of official course registration forms.
            </p>

            <h2>3. Fee Payment & Installments</h2>
            <p>
              Students enrolling in our courses agree to pay the fees in accordance with the specified schedule (whether one-time or installment-based). Failure to clear dues on time may result in suspension from live labs or class sessions.
            </p>

            <h2>4. Intellectual Property</h2>
            <p>
              All course material, syllabus structures, website layouts, custom graphics, and code snippets shown on this website or supplied during training sessions are the intellectual property of **VCODE TECHNOLOGIES** and VCODEPRO Academy. You may not copy, resell, or distribute them without written consent.
            </p>

            <h2>5. Disclaimer</h2>
            <p>
              VCODEPRO Academy makes no guarantees regarding placement salary scales or immediate job allocation. Success depends on the student's project completion, technical evaluations, and interview clearances.
            </p>

            <h2>6. Governing Law</h2>
            <p>
              Any claims relating to VCODEPRO Academy's website or academic services shall be governed by the laws of the State of Kerala, India, without regard to conflict of law provisions.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
