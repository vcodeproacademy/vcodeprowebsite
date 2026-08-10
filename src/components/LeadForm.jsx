import React, { useState } from 'react';
import { X, Send, CheckCircle, AlertCircle } from 'lucide-react';
import './LeadForm.css';

export default function LeadForm({ isOpen, onClose, selectedCourseDefault = "" }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    course: selectedCourseDefault || 'Digital Marketing',
    message: ''
  });
  
  const [status, setStatus] = useState('idle'); // idle | submitting | success | error
  const [errorMessage, setErrorMessage] = useState('');

  // Automatically update course if default changes (e.g. user clicked enroll on a specific page)
  React.useEffect(() => {
    if (selectedCourseDefault) {
      setFormData(prev => ({ ...prev, course: selectedCourseDefault }));
    }
  }, [selectedCourseDefault]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Basic validations
    if (!formData.name || !formData.email || !formData.phone) {
      setStatus('error');
      setErrorMessage('Please fill in all required fields.');
      return;
    }

    if (formData.phone.length < 10) {
      setStatus('error');
      setErrorMessage('Please enter a valid phone number (at least 10 digits).');
      return;
    }

    setStatus('submitting');

    try {
      // Replace with your Google Apps Script Web App URL
      // Since it is client side, you can paste the URL directly here or load from env.
      const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycby-YOUR-SCRIPT-ID-HERE/exec';
      
      // In production mode, submit via fetch. For testing, simulate success if not configured.
      if (GOOGLE_SCRIPT_URL.includes('YOUR-SCRIPT-ID-HERE')) {
        // Simulation delay
        await new Promise(resolve => setTimeout(resolve, 1500));
        console.log("Mock Submit Lead:", formData);
        setStatus('success');
      } else {
        const response = await fetch(GOOGLE_SCRIPT_URL, {
          method: 'POST',
          mode: 'no-cors', // standard cors mode for Google Apps Script Web Apps
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(formData)
        });
        setStatus('success');
      }
      
      // Reset form
      setFormData({
        name: '',
        email: '',
        phone: '',
        course: 'Digital Marketing',
        message: ''
      });
    } catch (err) {
      console.error(err);
      setStatus('error');
      setErrorMessage('Something went wrong. Please check your network and try again.');
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal-container glass-panel">
        <button className="modal-close" onClick={onClose} aria-label="Close modal">
          <X size={20} />
        </button>

        {status === 'success' ? (
          <div className="modal-success-screen">
            <CheckCircle className="success-icon" size={60} />
            <h2 className="success-title">Thank You!</h2>
            <p className="success-desc">
              Your consultation request has been successfully submitted. Our career advisor will contact you within 24 hours.
            </p>
            <button className="btn btn-primary" onClick={onClose}>
              Close Window
            </button>
          </div>
        ) : (
          <div className="modal-content">
            <h2 className="modal-title">Book Free Career Consultation</h2>
            <p className="modal-subtitle">
              Take the first step toward your tech career. Fill in your details below to schedule a session with our industry experts.
            </p>

            {status === 'error' && (
              <div className="form-error-alert">
                <AlertCircle size={18} />
                <span>{errorMessage}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="modal-form">
              <div className="input-group">
                <label className="input-label" htmlFor="lead-name">Full Name *</label>
                <input
                  id="lead-name"
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  className="input-field"
                  required
                  disabled={status === 'submitting'}
                />
              </div>

              <div className="form-row-2">
                <div className="input-group">
                  <label className="input-label" htmlFor="lead-email">Email Address *</label>
                  <input
                    id="lead-email"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                    className="input-field"
                    required
                    disabled={status === 'submitting'}
                  />
                </div>

                <div className="input-group">
                  <label className="input-label" htmlFor="lead-phone">Phone Number *</label>
                  <input
                    id="lead-phone"
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Enter 10 digit mobile"
                    className="input-field"
                    required
                    disabled={status === 'submitting'}
                  />
                </div>
              </div>

              <div className="input-group">
                <label className="input-label" htmlFor="lead-course">Select Course of Interest</label>
                <select
                  id="lead-course"
                  name="course"
                  value={formData.course}
                  onChange={handleChange}
                  className="input-field select-field"
                  disabled={status === 'submitting'}
                >
                  <option value="Digital Marketing">Digital Marketing & SEO</option>
                  <option value="Software Testing">AI Integrated Software Testing</option>
                  <option value="Python Full Stack">Python Full Stack Development</option>
                  <option value="Artificial Intelligence">Artificial Intelligence & GenAI</option>
                  <option value="Cloud DevOps">Cloud Computing & DevOps</option>
                  <option value="Cyber Security">Cyber Security & Ethical Hacking</option>
                </select>
              </div>

              <div className="input-group">
                <label className="input-label" htmlFor="lead-msg">Your Message (Optional)</label>
                <textarea
                  id="lead-msg"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us about your qualification or career goals..."
                  className="input-field textarea-field"
                  disabled={status === 'submitting'}
                ></textarea>
              </div>

              <button 
                type="submit" 
                className="btn btn-primary w-full submit-btn" 
                disabled={status === 'submitting'}
              >
                {status === 'submitting' ? (
                  <>
                    <span className="spinner"></span>
                    <span>Submitting Request...</span>
                  </>
                ) : (
                  <>
                    <Send size={16} />
                    <span>Submit Enquiry</span>
                  </>
                )}
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
