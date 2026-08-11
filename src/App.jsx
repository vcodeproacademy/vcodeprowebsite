import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import WhatsAppBtn from './components/WhatsAppBtn';
import GeminiBot from './components/GeminiBot';
import LeadForm from './components/LeadForm';

// Pages
import Home from './pages/Home';
import About from './pages/About';
import Courses from './pages/Courses';
import CourseDetail from './pages/CourseDetail';
import Placements from './pages/Placements';
import Blog from './pages/Blog';
import Contact from './pages/Contact';
import Privacy from './pages/Privacy';
import Terms from './pages/Terms';
import AdminCRM from './pages/AdminCRM';

export default function App() {
  const [isEnquiryOpen, setIsEnquiryOpen] = useState(false);
  const [enquiryCourseDefault, setEnquiryCourseDefault] = useState('');

  const handleOpenEnquiry = (courseName = '') => {
    setEnquiryCourseDefault(courseName);
    setIsEnquiryOpen(true);
  };

  const handleCloseEnquiry = () => {
    setIsEnquiryOpen(false);
    setEnquiryCourseDefault('');
  };

  return (
    <Router>
      <div className="app-layout">
        {/* Navigation Bar */}
        <Navbar onOpenEnquiry={() => handleOpenEnquiry()} />

        {/* Page Routing */}
        <main className="main-content-flow">
          <Routes>
            <Route path="/" element={<Home onOpenEnquiry={handleOpenEnquiry} />} />
            <Route path="/about" element={<About />} />
            <Route path="/courses" element={<Courses onOpenEnquiry={handleOpenEnquiry} />} />
            <Route path="/courses/:id" element={<CourseDetail onOpenEnquiry={handleOpenEnquiry} />} />
            <Route path="/placements" element={<Placements />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/privacy" element={<Privacy />} />
            <Route path="/terms" element={<Terms />} />
            <Route path="/admin-secret" element={<AdminCRM />} />
            {/* Fallback route redirecting back to Home */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>

        {/* Multi-column Footer */}
        <Footer onOpenEnquiry={() => handleOpenEnquiry()} />

        {/* Floating WhatsApp Action Button */}
        <WhatsAppBtn />

        {/* Floating Gemini AI Chatbot */}
        <GeminiBot />

        {/* Global Popup Lead Capture Form */}
        <LeadForm 
          isOpen={isEnquiryOpen} 
          onClose={handleCloseEnquiry} 
          selectedCourseDefault={enquiryCourseDefault}
        />
      </div>
    </Router>
  );
}
