import React, { useState, useRef, useEffect } from 'react';
import { Sparkles, X, Send, Bot, MessageSquare } from 'lucide-react';
import './GeminiBot.css';

export default function GeminiBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'bot',
      text: "Hi! I am Gemini, your VCODEPRO Academy assistant. Ask me anything about our IT courses, fee installment plans, career placement support, or Kakkanad campus location!"
    }
  ]);
  const [inputVal, setInputVal] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!inputVal.trim()) return;

    const userMsg = {
      id: Date.now(),
      sender: 'user',
      text: inputVal
    };

    setMessages(prev => [...prev, userMsg]);
    setInputVal('');
    setIsTyping(true);

    // Simulate AI response based on questions
    setTimeout(() => {
      const botResponse = generateAIResponse(userMsg.text);
      setMessages(prev => [...prev, {
        id: Date.now() + 1,
        sender: 'bot',
        text: botResponse
      }]);
      setIsTyping(false);
    }, 1200);
  };

  const generateAIResponse = (query) => {
    const q = query.toLowerCase();
    
    // Course: Software Testing
    if (q.includes('testing') || q.includes('qa') || q.includes('selenium') || q.includes('playwright')) {
      return "Our 'AI-Integrated Software Testing' program is a 4-month course. It covers Manual Testing, Java, Selenium, Playwright, API Testing (Postman), SQL, and Jira, along with AI test-case generation. The total fee is ₹35,000 with flexible installments. Placements are 100% supported.";
    }
    
    // Course: Digital Marketing
    if (q.includes('marketing') || q.includes('seo') || q.includes('google ads') || q.includes('meta ads')) {
      return "Our 'Digital Marketing & AI-Driven Growth' program is a 3-month course. You will master SEO, Google Search Ads, Meta Campaigns (Instagram/Facebook), and AI copy/creative generators (ChatGPT, Midjourney). The fee is ₹25,000 with installment availability.";
    }

    // Course: Python Full Stack
    if (q.includes('python') || q.includes('django') || q.includes('react') || q.includes('full stack')) {
      return "Our 'Python Full Stack Development' course is a comprehensive 6-month program. It covers HTML, CSS, JavaScript ES6, React.js, Python core, OOP, Django REST Framework, PostgreSQL, and Docker containerization. The fee is ₹48,000 with installment options.";
    }

    // Course: AI / Generative AI
    if (q.includes('ai') || q.includes('artificial intelligence') || q.includes('chatgpt') || q.includes('machine learning') || q.includes('langchain')) {
      return "Our 'Artificial Intelligence & GenAI Engineering' program is a 5-month advanced course. It covers Python data science libraries, Machine Learning, Deep Learning, Prompt Engineering, Vector Databases (Pinecone), and LLM agent frameworks (LangChain/LlamaIndex). The fee is ₹55,000.";
    }

    // Course: Cloud / DevOps
    if (q.includes('cloud') || q.includes('devops') || q.includes('kubernetes') || q.includes('docker') || q.includes('aws')) {
      return "Our 'Cloud Computing & DevOps' course runs for 4 months. You will learn AWS cloud administration, Docker containers, Kubernetes cluster management, Terraform Infrastructure-as-Code (IaC), GitOps with ArgoCD, and CI/CD pipelines. The fee is ₹40,000.";
    }

    // Course: Cyber Security / Hacking
    if (q.includes('cyber') || q.includes('security') || q.includes('hacking') || q.includes('ethical')) {
      return "Our 'Cyber Security & Advanced Ethical Hacking' program is a 4-month course. It includes networking foundations, Kali Linux pentesting tools (Nmap, Metasploit), OWASP Top 10 web vulnerabilities, and defensive setups. The fee is ₹45,000.";
    }

    // Placements
    if (q.includes('placement') || q.includes('job') || q.includes('salary') || q.includes('hired') || q.includes('work')) {
      return "VCODEPRO Academy offers 100% placement support. We run technical mock interviews, ATS resume reviews, and LinkedIn profile optimizations. Our average CTC is 4.5 LPA, with the highest package at 12 LPA. We have 150+ active hiring partners!";
    }

    // Fees / Price
    if (q.includes('fee') || q.includes('price') || q.includes('cost') || q.includes('payment') || q.includes('installment')) {
      return "Course fees are: Digital Marketing (₹25,000), Software Testing (₹35,000), Cloud/DevOps (₹40,000), Cyber Security (₹45,000), Python Full Stack (₹48,000), and AI Engineering (₹55,000). We support flexible monthly installment schedules so you don't have to pay all at once!";
    }

    // Location / Address
    if (q.includes('location') || q.includes('address') || q.includes('where') || q.includes('campus') || q.includes('kochi') || q.includes('kakkanad')) {
      return "Our campus address is: VCODEPRO ACADEMY, Kc Arcade, P.O, CSEZ, Kakkanad, Kerala 682037. You are welcome to visit our labs for a free career consultation session!";
    }

    // Contact / Phone / Email
    if (q.includes('contact') || q.includes('phone') || q.includes('number') || q.includes('call') || q.includes('email') || q.includes('mail')) {
      return "You can call our admissions office directly at +91 6282 359 553, email us at info@vcodeproacademy.com, or use the floating WhatsApp support button on the bottom right!";
    }

    // Duration
    if (q.includes('duration') || q.includes('month') || q.includes('week') || q.includes('time') || q.includes('long')) {
      return "Course durations vary: Digital Marketing (3 months), Software Testing (4 months), DevOps/Cloud (4 months), Cyber Security (4 months), AI Engineering (5 months), and Python Full Stack (6 months). We have both weekday and weekend batches.";
    }

    // Default
    return "I want to make sure I give you the correct details! You can ask about our 'Courses' (Testing, Full Stack, Marketing, AI, DevOps), 'Fees', 'Placement assistance', 'Location', or 'Contact info'. You can also call us directly at 6282359553.";
  };

  return (
    <div className="gemini-widget-container">
      {/* Chat Window Panel */}
      {isOpen && (
        <div className="gemini-chat-window glass-panel">
          {/* Header */}
          <div className="gemini-header">
            <div className="bot-title">
              <div className="bot-avatar-glow">
                <Sparkles size={18} fill="#fff" />
              </div>
              <div className="bot-name-status">
                <span className="bot-display-name">Gemini AI Assistant</span>
                <span className="bot-desc">VCODEPRO Career Bot</span>
              </div>
            </div>
            <button className="gemini-close-btn" onClick={() => setIsOpen(false)} aria-label="Close Chat">
              <X size={18} />
            </button>
          </div>

          {/* Messages Log */}
          <div className="gemini-messages-log">
            {messages.map((msg) => (
              <div key={msg.id} className={`gemini-msg-row ${msg.sender}`}>
                {msg.sender === 'bot' && (
                  <div className="msg-bot-icon">
                    <Bot size={14} />
                  </div>
                )}
                <div className={`gemini-msg-bubble ${msg.sender}`}>
                  <p>{msg.text}</p>
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="gemini-msg-row bot">
                <div className="msg-bot-icon">
                  <Bot size={14} />
                </div>
                <div className="gemini-msg-bubble bot typing-indicator">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Form */}
          <form onSubmit={handleSendMessage} className="gemini-input-form">
            <input
              type="text"
              placeholder="Ask a question..."
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              className="gemini-input-field"
              disabled={isTyping}
            />
            <button type="submit" className="gemini-send-btn" disabled={!inputVal.trim() || isTyping}>
              <Send size={16} />
            </button>
          </form>
        </div>
      )}

      {/* Floating Action Button */}
      <button 
        onClick={() => setIsOpen(!isOpen)} 
        className={`gemini-float-btn ${isOpen ? 'active' : ''}`}
        aria-label="Toggle Gemini Career Bot"
      >
        {isOpen ? (
          <X size={26} />
        ) : (
          <div className="gemini-icon-wrapper">
            <Sparkles size={24} className="gemini-sparkle-icon" />
          </div>
        )}
        {!isOpen && <span className="gemini-tooltip">Ask Gemini AI</span>}
      </button>
    </div>
  );
}
