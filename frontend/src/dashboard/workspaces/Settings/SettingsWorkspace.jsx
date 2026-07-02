import { useState } from 'react';
import { FiCreditCard, FiKey, FiAlertTriangle, FiUser, FiGlobe, FiFileText } from 'react-icons/fi';

const MOCK_INVOICES = [
  { id: 'inv-3401', date: 'Jun 20, 2026', amount: '$49.00', status: 'Paid' },
  { id: 'inv-3212', date: 'May 20, 2026', amount: '$49.00', status: 'Paid' },
  { id: 'inv-2998', date: 'Apr 20, 2026', amount: '$49.00', status: 'Paid' },
];

export default function SettingsWorkspace({ addNotification }) {
  const [activeSubTab, setActiveSubTab] = useState('profile');
  
  // Dev keys mock state
  const [apiKey, setApiKey] = useState('rp_live_7x9A1b2C3d4E5f6G7h8I9j0K');
  const [showKey, setShowKey] = useState(false);

  // Profile states
  const [profileName, setProfileName] = useState('Ritik Sharma');
  const [profileEmail, setProfileEmail] = useState('ritik@rippost.com');

  const handleProfileSave = (e) => {
    e.preventDefault();
    addNotification('Profile settings updated successfully!', 'info');
  };

  const handleGenerateNewKey = () => {
    const randomKey = 'rp_live_' + Array.from({length: 24}, () => Math.random().toString(36)[2]).join('');
    setApiKey(randomKey);
    addNotification('A new API secret key has been generated!', 'info');
  };

  const handleCopyKey = () => {
    navigator.clipboard.writeText(apiKey);
    addNotification('API key copied to clipboard!', 'info');
  };

  return (
    <div className="db-workspace-settings">
      <div className="workspace-header-simple">
        <h2 className="workspace-title">Settings & Subscriptions</h2>
        <p className="workspace-subtitle">Configure workspace details, developer credentials, subscription renewals, and billing records.</p>
      </div>

      <div className="settings-tab-layout">
        {/* Left Subnav */}
        <div className="settings-subnav">
          <button 
            className={`settings-subnav-item ${activeSubTab === 'profile' ? 'active' : ''}`}
            onClick={() => setActiveSubTab('profile')}
          >
            <FiUser />
            <span>Profile & Account</span>
          </button>
          <button 
            className={`settings-subnav-item ${activeSubTab === 'billing' ? 'active' : ''}`}
            onClick={() => setActiveSubTab('billing')}
          >
            <FiCreditCard />
            <span>Billing & Invoices</span>
          </button>
          <button 
            className={`settings-subnav-item ${activeSubTab === 'keys' ? 'active' : ''}`}
            onClick={() => setActiveSubTab('keys')}
          >
            <FiKey />
            <span>Developer API Keys</span>
          </button>
          <button 
            className={`settings-subnav-item ${activeSubTab === 'danger' ? 'active' : ''}`}
            onClick={() => setActiveSubTab('danger')}
          >
            <FiAlertTriangle />
            <span>Danger Zone</span>
          </button>
        </div>

        {/* Right Settings Panel */}
        <div className="settings-panel-content">
          {activeSubTab === 'profile' && (
            <div className="db-card-panel">
              <h3 className="settings-panel-title">General Account Settings</h3>
              <form onSubmit={handleProfileSave}>
                <div className="form-group">
                  <label className="form-label">Full Name</label>
                  <input 
                    type="text" 
                    className="db-input" 
                    value={profileName}
                    onChange={(e) => setProfileName(e.target.value)}
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Email Address</label>
                  <input 
                    type="email" 
                    className="db-input" 
                    value={profileEmail}
                    onChange={(e) => setProfileEmail(e.target.value)}
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Default Target Language</label>
                  <select className="db-select">
                    <option value="en">English (US)</option>
                    <option value="en-gb">English (UK)</option>
                    <option value="hi">Hindi (India)</option>
                    <option value="es">Spanish</option>
                  </select>
                </div>

                <button type="submit" className="db-primary-btn">
                  Save Profile
                </button>
              </form>
            </div>
          )}

          {activeSubTab === 'billing' && (
            <div className="billing-settings-wrapper">
              {/* Plan Card */}
              <div className="db-card-panel plan-panel">
                <div className="plan-meta-row">
                  <div>
                    <span className="current-plan-badge">CURRENT PLAN</span>
                    <h3 className="plan-name">Pro Creator (Annual)</h3>
                    <p className="plan-renewal">Renews on Oct 14, 2026 for $490.00/year</p>
                  </div>
                  <button className="db-secondary-btn" onClick={() => addNotification('Upgrades will support Stripe integrations on production release.', 'info')}>
                    Cancel Plan
                  </button>
                </div>
                
                <div className="plan-benefits-checklist">
                  <div className="benefit-item">✓ Unlimited drafts & platform repurposing</div>
                  <div className="benefit-item">✓ Access to premium Gemini models</div>
                  <div className="benefit-item">✓ High-speed priority generation</div>
                  <div className="benefit-item">✓ API endpoints for headless creation</div>
                </div>
              </div>

              {/* Invoice History */}
              <div className="db-card-panel invoice-panel">
                <h3 className="settings-panel-title">Invoice & Transaction History</h3>
                <table className="db-table">
                  <thead>
                    <tr>
                      <th>Invoice ID</th>
                      <th>Billing Date</th>
                      <th>Total Charged</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {MOCK_INVOICES.map(inv => (
                      <tr key={inv.id}>
                        <td className="font-mono">{inv.id}</td>
                        <td>{inv.date}</td>
                        <td>{inv.amount}</td>
                        <td>
                          <span className="badge-status status-success">{inv.status}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeSubTab === 'keys' && (
            <div className="db-card-panel">
              <h3 className="settings-panel-title">Developer Credentials</h3>
              <p className="panel-p-desc">Use these credentials to interact with RipPost programmatically or deploy your custom repurposing pipelines via curl.</p>
              
              <div className="form-group">
                <label className="form-label font-medium">RipPost API Key</label>
                <div className="api-key-input-row">
                  <input
                    type={showKey ? 'text' : 'password'}
                    className="db-input key-input-font"
                    value={apiKey}
                    readOnly
                  />
                  <button className="db-secondary-btn" onClick={() => setShowKey(!showKey)}>
                    {showKey ? 'Hide' : 'Reveal'}
                  </button>
                  <button className="db-secondary-btn" onClick={handleCopyKey}>
                    Copy Key
                  </button>
                </div>
              </div>

              <div className="api-actions-row">
                <button className="db-primary-btn" onClick={handleGenerateNewKey}>
                  Roll/Rotate Secret Key
                </button>
                <span className="warning-note">Warning: Rotating this key will immediately revoke access to existing integrations.</span>
              </div>
            </div>
          )}

          {activeSubTab === 'danger' && (
            <div className="db-card-panel danger-panel">
              <h3 className="settings-panel-title text-red">Danger Zone</h3>
              <p className="panel-p-desc">These actions are permanent and cannot be undone. Be careful when deleting workspace nodes.</p>

              <div className="danger-action-row">
                <div className="danger-action-text">
                  <h4>Clear Workspace Storage Cache</h4>
                  <p>Reset and wipe all local draft revisions, assets, and saved prompt configurations.</p>
                </div>
                <button 
                  className="db-danger-btn"
                  onClick={() => {
                    localStorage.removeItem('rippost_assets');
                    localStorage.removeItem('rippost_brand');
                    addNotification('Workspace cache cleared successfully. Refreshing layout.', 'info');
                    setTimeout(() => window.location.reload(), 1500);
                  }}
                >
                  Clear Cache
                </button>
              </div>

              <div className="danger-action-row border-top">
                <div className="danger-action-text">
                  <h4>Delete Workspace Node</h4>
                  <p>Permanently remove the organization database, revoke active billing subscriptions, and wipe account data.</p>
                </div>
                <button 
                  className="db-danger-btn"
                  onClick={() => addNotification('To delete a node, contact support@rippost.com.', 'error')}
                >
                  Delete Organization
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
