import React from 'react';
import { MessageSquareCode } from 'lucide-react';
import './WhatsAppBtn.css';

export default function WhatsAppBtn() {
  const whatsappNumber = '+919876543210'; // Replace with vcodepro actual number
  const preFilledMessage = encodeURIComponent(
    "Hi VCODEPRO Academy, I would like to enquire about your professional IT training courses and upcoming batches."
  );

  return (
    <a
      href={`https://wa.me/${whatsappNumber}?text=${preFilledMessage}`}
      target="_blank"
      rel="noopener noreferrer"
      className="whatsapp-float-btn"
      aria-label="Chat on WhatsApp"
    >
      <div className="whatsapp-icon-wrapper">
        {/* Lucide icon representation of chat/code */}
        <MessageSquareCode size={26} />
      </div>
      <span className="tooltip-text">Chat with Us</span>
    </a>
  );
}
