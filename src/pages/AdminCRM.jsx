import React, { useState, useEffect } from 'react';
import { 
  Lock, KeyRound, Search, Download, RefreshCw, 
  LogOut, Phone, MessageSquare, AlertCircle, FileSpreadsheet, Users, GraduationCap 
} from 'lucide-react';
import './AdminCRM.css';

// Helper function to calculate SHA-256 hash natively in modern browsers
async function sha256(message) {
  const msgBuffer = new TextEncoder().encode(message);
  const hashBuffer = await crypto.subtle.digest('SHA-256', msgBuffer);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
  return hashHex;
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

  // Target Hashed credentials (SHA-256)
  // Username: "VCODE" -> Hash: 632d43e5c70ef3d100067fb1179d67569103e30f142b781bc09320e8a715bf85
  // Password: "Vcode@9526" -> Hash: 3dfc879d7cefe9d08fe3c93ee5b565bb49bb840f3531b26c7104d5500e5720de
  const TARGET_USER_HASH = '632d43e5c70ef3d100067fb1179d67569103e30f142b781bc09320e8a715bf85';
  const TARGET_PASS_HASH = '3dfc879d7cefe9d08fe3c93ee5b565bb49bb840f3531b26c7104d5500e5720de';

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

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoginError('');
    setIsVerifying(true);

    try {
      const userHash = await sha256(usernameInput.trim());
      const passHash = await sha256(passwordInput.trim());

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
    const matchesSearch = 
      (lead.name || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
      (lead.email || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
      (lead.phone || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
      (lead.message || '').toLowerCase().includes(searchTerm.toLowerCase());
      
    const matchesCourse = 
      selectedCourse === 'all' || 
      (lead.course || '').toLowerCase().includes(selectedCourse.toLowerCase()) ||
      (selectedCourse === 'testing' && (lead.course || '').toLowerCase().includes('testing')) ||
      (selectedCourse === 'marketing' && (lead.course || '').toLowerCase().includes('marketing')) ||
      (selectedCourse === 'python' && (lead.course || '').toLowerCase().includes('python')) ||
      (selectedCourse === 'ai' && (lead.course || '').toLowerCase().includes('intelligence'));

    return matchesSearch && matchesCourse;
  });

  // Calculate statistics
  const totalCount = leads.length;
  const filteredCount = filteredLeads.length;
  const courseCounts = leads.reduce((acc, lead) => {
    const cName = lead.course || 'Other';
    acc[cName] = (acc[cName] || 0) + 1;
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
                {filteredLeads.map((lead, index) => (
                  <tr key={index}>
                    <td className="lead-time">
                      {lead.timestamp ? new Date(lead.timestamp).toLocaleString('en-IN', {
                        day: 'numeric',
                        month: 'short',
                        hour: '2-digit',
                        minute: '2-digit'
                      }) : 'N/A'}
                    </td>
                    <td className="lead-name">{lead.name || 'N/A'}</td>
                    <td className="lead-contacts">
                      <span className="contact-email">{lead.email || 'N/A'}</span>
                      <span className="contact-phone">{lead.phone || 'N/A'}</span>
                    </td>
                    <td className="lead-course">
                      <span className="course-badge">{lead.course || 'N/A'}</span>
                    </td>
                    <td className="lead-message" title={lead.message}>
                      {lead.message || <span className="no-msg">No message provided</span>}
                    </td>
                    <td className="lead-actions">
                      <a href={`tel:${lead.phone}`} className="action-btn call" title="Call Student">
                        <Phone size={14} />
                      </a>
                      <a 
                        href={`https://wa.me/${(lead.phone || '').replace(/\+/g, '')}`} 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="action-btn wa" 
                        title="Chat on WhatsApp"
                      >
                        <MessageSquare size={14} />
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
