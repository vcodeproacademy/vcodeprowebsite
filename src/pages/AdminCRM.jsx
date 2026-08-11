import React, { useState, useEffect } from 'react';
import { 
  Lock, KeyRound, Search, Download, RefreshCw, 
  LogOut, Phone, MessageSquare, AlertCircle, FileSpreadsheet, Users, GraduationCap 
} from 'lucide-react';
import './AdminCRM.css';

// Pure JS hash function that runs in any environment (including non-secure HTTP contexts)
function simpleHash(str) {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = (hash << 5) - hash + str.charCodeAt(i);
    hash |= 0; // Convert to 32bit integer
  }
  return hash.toString(36);
}

// Helper to format timestamps without crashing on invalid dates
function formatTimestamp(timestampStr) {
  if (!timestampStr) return 'N/A';
  try {
    const d = new Date(timestampStr);
    if (isNaN(d.getTime())) return String(timestampStr);
    return d.toLocaleString('en-IN', {
      day: 'numeric',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit'
    });
  } catch (e) {
    return String(timestampStr);
  }
}

export default function AdminCRM() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [usernameInput, setUsernameInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');
  const [loginError, setLoginError] = useState('');
  const [isVerifying, setIsVerifying] = useState(false);

  // Leads state
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCourse, setSelectedCourse] = useState('all');
  const [fetchError, setFetchError] = useState('');

  // Target Obfuscated credentials (Pure JS Hash)
  // Username: "VCODE" -> Hash: 1cirer
  // Password: "Vcode@9526" -> Hash: -eil8zn
  const TARGET_USER_HASH = '1cirer';
  const TARGET_PASS_HASH = '-eil8zn';

  const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbyIkf-xmnCdyfzSYwmEKAPC9cR5V6Q3xEhjCosEZLsEWscNds87pj443PmrRKM9nU82Ag/exec';

  useEffect(() => {
    // Check if user is already authenticated in this browser session
    const sessionAuth = sessionStorage.getItem('vcodepro_admin_auth');
    if (sessionAuth === 'true') {
      setIsAuthenticated(true);
    }
  }, []);

  useEffect(() => {
    if (isAuthenticated) {
      fetchLeads();
    }
  }, [isAuthenticated]);

  const handleLogin = (e) => {
    e.preventDefault();
    setLoginError('');
    setIsVerifying(true);

    try {
      const userHash = simpleHash(usernameInput.trim());
      const passHash = simpleHash(passwordInput.trim());

      if (userHash === TARGET_USER_HASH && passHash === TARGET_PASS_HASH) {
        setIsAuthenticated(true);
        sessionStorage.setItem('vcodepro_admin_auth', 'true');
        setUsernameInput('');
        setPasswordInput('');
      } else {
        setLoginError('Invalid Username or Password.');
      }
    } catch (err) {
      console.error(err);
      setLoginError('Authentication failed due to system error.');
    } finally {
      setIsVerifying(false);
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    sessionStorage.removeItem('vcodepro_admin_auth');
  };

  const fetchLeads = async () => {
    setLoading(true);
    setFetchError('');
    try {
      // In Google Apps Script, doGet fetches all leads
      const response = await fetch(GOOGLE_SCRIPT_URL);
      const json = await response.json();
      if (json.status === 'success' && Array.isArray(json.data)) {
        // Sort leads by Timestamp descending
        const sorted = json.data.reverse();
        setLeads(sorted);
      } else {
        setFetchError('Failed to parse spreadsheet records. Make sure doGet is deployed.');
      }
    } catch (err) {
      console.error(err);
      setFetchError('Failed to fetch data from Google Sheets. Ensure your Apps Script URL supports CORS GET responses.');
    } finally {
      setLoading(false);
    }
  };

  // CSV Export utility
  const exportToCSV = () => {
    if (leads.length === 0) return;
    
    // Headers
    const headers = ['Timestamp', 'Name', 'Email', 'Phone', 'Course', 'Message'];
    const csvRows = [headers.join(',')];
    
    // Add Rows
    filteredLeads.forEach(lead => {
      const values = [
        `"${lead.timestamp || ''}"`,
        `"${lead.name || ''}"`,
        `"${lead.email || ''}"`,
        `"${lead.phone || ''}"`,
        `"${lead.course || ''}"`,
        `"${(lead.message || '').replace(/"/g, '""')}"`
      ];
      csvRows.push(values.join(','));
    });
    
    const csvContent = "data:text/csv;charset=utf-8," + csvRows.join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `VCODEPRO_Leads_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Filtering Logic
  const filteredLeads = leads.filter(lead => {
    if (!lead) return false;
    const name = String(lead.name || '').toLowerCase();
    const email = String(lead.email || '').toLowerCase();
    const phone = String(lead.phone || '').toLowerCase();
    const message = String(lead.message || '').toLowerCase();
    const course = String(lead.course || '').toLowerCase();

    const matchesSearch = 
      name.includes(searchTerm.toLowerCase()) ||
      email.includes(searchTerm.toLowerCase()) ||
      phone.includes(searchTerm.toLowerCase()) ||
      message.includes(searchTerm.toLowerCase());
      
    const matchesCourse = 
      selectedCourse === 'all' || 
      course.includes(selectedCourse.toLowerCase()) ||
      (selectedCourse === 'testing' && course.includes('testing')) ||
      (selectedCourse === 'marketing' && course.includes('marketing')) ||
      (selectedCourse === 'python' && course.includes('python')) ||
      (selectedCourse === 'ai' && course.includes('intelligence'));

    return matchesSearch && matchesCourse;
  });

  // Calculate statistics
  const totalCount = leads.length;
  const filteredCount = filteredLeads.length;
  const courseCounts = leads.reduce((acc, lead) => {
    if (lead) {
      const cName = String(lead.course || 'Other');
      acc[cName] = (acc[cName] || 0) + 1;
    }
    return acc;
  }, {});

  if (!isAuthenticated) {
    return (
      <div className="admin-login-page">
        <div className="glow-orb glow-orb-primary" style={{ top: '25%', left: '20%' }}></div>
        <div className="glow-orb glow-orb-secondary" style={{ top: '55%', right: '20%' }}></div>

        <div className="login-card glass-panel text-center">
          <div className="lock-icon-container">
            <Lock size={32} />
          </div>
          <h1 className="login-title">VCODEPRO CRM</h1>
          <p className="login-subtitle">Enter credentials to access lead manager gate.</p>

          {loginError && (
            <div className="form-error-alert">
              <AlertCircle size={18} />
              <span>{loginError}</span>
            </div>
          )}

          <form onSubmit={handleLogin} className="login-form">
            <div className="input-group">
              <label className="input-label" htmlFor="admin-user">Username</label>
              <input
                id="admin-user"
                type="text"
                value={usernameInput}
                onChange={(e) => setUsernameInput(e.target.value)}
                placeholder="Enter username"
                className="input-field"
                required
                disabled={isVerifying}
              />
            </div>

            <div className="input-group">
              <label className="input-label" htmlFor="admin-pass">Password</label>
              <input
                id="admin-pass"
                type="password"
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                placeholder="Enter password"
                className="input-field"
                required
                disabled={isVerifying}
              />
            </div>

            <button type="submit" className="btn btn-primary w-full login-btn" disabled={isVerifying}>
              {isVerifying ? (
                <>
                  <span className="spinner"></span>
                  <span>Verifying Gate...</span>
                </>
              ) : (
                <>
                  <KeyRound size={16} />
                  <span>Decrypt & Log In</span>
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-crm-page container">
      {/* Header bar */}
      <header className="crm-header">
        <div className="crm-brand">
          <GraduationCap size={28} className="crm-brand-icon" />
          <div>
            <h1 className="crm-main-title">Admissions CRM</h1>
            <p className="crm-subtitle">Student lead database logging panel</p>
          </div>
        </div>
        <div className="crm-header-actions">
          <button onClick={fetchLeads} className="btn btn-secondary" disabled={loading}>
            <RefreshCw size={16} className={loading ? 'spin-icon' : ''} />
            <span>Sync Sheets</span>
          </button>
          <button onClick={handleLogout} className="btn btn-logout">
            <LogOut size={16} />
            <span>Logout</span>
          </button>
        </div>
      </header>

      {/* Stats row */}
      <section className="crm-stats-grid">
        <div className="crm-stat-box glass-panel">
          <Users size={24} className="stat-box-icon purple" />
          <div className="stat-box-info">
            <span className="stat-box-val">{totalCount}</span>
            <span className="stat-box-label">Total Leads Logged</span>
          </div>
        </div>

        <div className="crm-stat-box glass-panel">
          <FileSpreadsheet size={24} className="stat-box-icon cyan" />
          <div className="stat-box-info">
            <span className="stat-box-val">{filteredCount}</span>
            <span className="stat-box-label">Filtered Results</span>
          </div>
        </div>
      </section>

      {/* Filter and Tool bar */}
      <section className="crm-filters-bar glass-panel">
        {/* Search */}
        <div className="crm-search-box">
          <Search size={18} className="crm-search-icon" />
          <input
            type="text"
            placeholder="Search leads by name, phone, or email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="crm-search-input"
          />
        </div>

        {/* Filter select */}
        <div className="crm-filter-select-wrapper">
          <select
            value={selectedCourse}
            onChange={(e) => setSelectedCourse(e.target.value)}
            className="crm-select-filter"
          >
            <option value="all">All Course Tracks</option>
            <option value="marketing">Digital Marketing</option>
            <option value="testing">Software Testing</option>
            <option value="python">Python Full Stack</option>
            <option value="ai">Artificial Intelligence</option>
            <option value="ops">Cloud & DevOps</option>
            <option value="cyber">Cyber Security</option>
          </select>
        </div>

        {/* Export CSV button */}
        <button onClick={exportToCSV} className="btn btn-primary btn-export" disabled={leads.length === 0}>
          <Download size={16} />
          <span>Export CSV</span>
        </button>
      </section>

      {/* Leads Table Container */}
      <section className="crm-table-container glass-panel">
        {loading ? (
          <div className="crm-loading-state text-center">
            <div className="spinner large"></div>
            <p>Syncing records with Google Sheets...</p>
          </div>
        ) : fetchError ? (
          <div className="crm-error-state text-center">
            <AlertCircle size={40} className="error-icon" />
            <p className="error-msg">{fetchError}</p>
            <button onClick={fetchLeads} className="btn btn-primary">
              <RefreshCw size={16} />
              <span>Retry Connection</span>
            </button>
          </div>
        ) : filteredLeads.length === 0 ? (
          <div className="crm-empty-state text-center">
            <p>No student inquiries found matching the filters.</p>
          </div>
        ) : (
          <div className="table-responsive">
            <table className="crm-table">
              <thead>
                <tr>
                  <th>Timestamp</th>
                  <th>Name</th>
                  <th>Contact Details</th>
                  <th>Syllabus Track</th>
                  <th>Message</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredLeads.map((lead, index) => {
                  if (!lead) return null;
                  const name = String(lead.name || 'N/A');
                  const email = String(lead.email || 'N/A');
                  const phone = String(lead.phone || 'N/A');
                  const course = String(lead.course || 'N/A');
                  const message = String(lead.message || '');
                  
                  return (
                    <tr key={index}>
                      <td className="lead-time">
                        {formatTimestamp(lead.timestamp)}
                      </td>
                      <td className="lead-name">{name}</td>
                      <td className="lead-contacts">
                        <span className="contact-email">{email}</span>
                        <span className="contact-phone">{phone}</span>
                      </td>
                      <td className="lead-course">
                        <span className="course-badge">{course}</span>
                      </td>
                      <td className="lead-message" title={message}>
                        {message || <span className="no-msg">No message provided</span>}
                      </td>
                      <td className="lead-actions">
                        <a href={`tel:${phone}`} className="action-btn call" title="Call Student">
                          <Phone size={14} />
                        </a>
                        <a 
                          href={`https://wa.me/${phone.replace(/\+/g, '')}`} 
                          target="_blank" 
                          rel="noopener noreferrer" 
                          className="action-btn wa" 
                          title="Chat on WhatsApp"
                        >
                          <MessageSquare size={14} />
                        </a>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
