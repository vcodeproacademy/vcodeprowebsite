import React, { useState } from 'react';
import { X, MessageSquare, Send } from 'lucide-react';
import './WhatsAppBtn.css';

export default function WhatsAppBtn() {
  const [isOpen, setIsOpen] = useState(false);
  const whatsappNumber = '916282359553'; // Updated with VCODEPRO's actual number

  const handleStartChat = (customMsg = "") => {
    const defaultText = customMsg || "Hi VCODEPRO Academy, I would like to enquire about your professional IT training courses and upcoming batches.";
    const encoded = encodeURIComponent(defaultText);
    window.open(`https://wa.me/${whatsappNumber}?text=${encoded}`, '_blank', 'noopener,noreferrer');
    setIsOpen(false);
  };

  return (
    <div className="whatsapp-widget-container">
      {/* WhatsApp Chat Pop-up Panel */}
      {isOpen && (
        <div className="whatsapp-chat-panel glass-panel">
          {/* Header */}
          <div className="chat-panel-header">
            <div className="support-profile">
              <div className="avatar-glow">
                {/* Fallback support character */}
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path></svg>
              </div>
              <div className="support-info">
                <span className="support-name">VCODEPRO Career Desk</span>
                <span className="support-status"><span className="online-dot"></span> Online</span>
              </div>
            </div>
            <button className="chat-close-btn" onClick={() => setIsOpen(false)} aria-label="Close Chat">
              <X size={18} />
            </button>
          </div>

          {/* Body */}
          <div className="chat-panel-body">
            <div className="chat-bubble received">
              <p>Hi there! 👋 Welcome to VCODEPRO Academy.</p>
            </div>
            <div className="chat-bubble received">
              <p>Need help selecting the perfect IT program or scheduling a free consultation class? Let's talk!</p>
            </div>
            
            {/* Quick Prompts */}
            <div className="quick-chats-grid">
              <button onClick={() => handleStartChat("I want to enquire about the AI Integrated Software Testing program.")} className="quick-chat-bubble">
                Software Testing Syllabus
              </button>
              <button onClick={() => handleStartChat("I want to enquire about the Python Full Stack Development course.")} className="quick-chat-bubble">
                Python Full Stack details
              </button>
              <button onClick={() => handleStartChat("Hi, I want to book a free career consultation class.")} className="quick-chat-bubble">
                Book Trial Class
              </button>
            </div>
          </div>

          {/* Footer CTA */}
          <div className="chat-panel-footer">
            <button className="btn btn-whatsapp-direct" onClick={() => handleStartChat()}>
              <Send size={16} />
              <span>Start Live WhatsApp Chat</span>
            </button>
          </div>
        </div>
      )}

      {/* Floating Action Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`whatsapp-float-btn ${isOpen ? 'active' : ''}`}
        aria-label="Toggle WhatsApp Support Window"
      >
        {isOpen ? (
          <X size={26} />
        ) : (
          <div className="whatsapp-icon-wrapper">
            <MessageSquare size={26} />
          </div>
        )}
        {!isOpen && <span className="tooltip-text">Chat on WhatsApp</span>}
      </button>
    </div>
  );
}
