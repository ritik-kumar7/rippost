import { FiZap, FiFileText, FiSliders, FiCpu, FiTrendingUp, FiArrowRight, FiPlay, FiPlus } from 'react-icons/fi';

export default function OverviewWorkspace({ 
  assets = [], 
  credits = 380, 
  onNavigate, 
  addNotification 
}) {
  const recentAssets = assets.slice(0, 3);

  const getPlatformColor = (platform) => {
    switch (platform) {
      case 'youtube': return '#ff0000';
      case 'linkedin': return '#0a66c2';
      case 'twitter': return '#000000';
      case 'instagram': return '#e1306c';
      case 'newsletter': return '#ff9900';
      case 'tiktok': return '#ff0050';
      case 'reddit': return '#ff4500';
      case 'medium': return '#02b875';
      case 'threads': return '#000000';
      case 'slack': return '#4a154b';
      default: return '#777777';
    }
  };

  return (
    <div className="db-workspace-overview">
      {/* Welcome banner */}
      <div className="overview-welcome-banner db-card-panel">
        <div className="welcome-text">
          <h2 className="workspace-title">Welcome back, Ritik</h2>
          <p className="workspace-subtitle">AI-powered content repurposing console. Transform your videos, blogs, and scripts into custom platform formats.</p>
        </div>
        <button className="db-primary-btn" onClick={() => onNavigate('generator')}>
          <FiPlus />
          <span>New Repurpose Draft</span>
        </button>
      </div>

      {/* Grid Stats */}
      <div className="analytics-stats-grid">
        <div className="stat-card">
          <div className="stat-card__icon-box" style={{ color: 'var(--color-accent-warm)' }}>
            <FiZap />
          </div>
          <div className="stat-card__content">
            <span className="stat-lbl">Remaining Budget</span>
            <span className="stat-val">{credits}</span>
            <span className="stat-sub">Credits units</span>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-card__icon-box" style={{ color: 'var(--color-accent)' }}>
            <FiFileText />
          </div>
          <div className="stat-card__content">
            <span className="stat-lbl">Generated Drafts</span>
            <span className="stat-val">{assets.length}</span>
            <span className="stat-sub">Across 5 channels</span>
          </div>
        </div>

      </div>

      {/* Core Split Layout */}
      <div className="analytics-details-grid">
        {/* Left Section: Recent Drafts */}
        <div className="db-card-panel chart-card">
          <div className="panel-section-title-row" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
            <h3 className="panel-section-title" style={{ margin: 0 }}>Recent Repurposed Assets</h3>
            {assets.length > 3 && (
              <button className="clear-btn" onClick={() => onNavigate('assets')}>
                <span>View all ({assets.length})</span>
                <FiArrowRight />
              </button>
            )}
          </div>

          {recentAssets.length === 0 ? (
            <div className="list-empty-state" style={{ padding: '2rem 1rem' }}>
              <span>No drafts created yet</span>
              <p>Generate some copy using the AI script creator to populate your workspace library.</p>
              <button className="db-secondary-btn" onClick={() => onNavigate('generator')} style={{ marginTop: '1rem' }}>
                Go to AI Generator
              </button>
            </div>
          ) : (
            <div className="assets-list" style={{ padding: 0 }}>
              {recentAssets.map((asset) => (
                <div 
                  key={asset.id} 
                  className="asset-list-item"
                  onClick={() => onNavigate('assets')}
                  style={{ border: '1px solid var(--color-border-light)', marginBottom: '8px' }}
                >
                  <div 
                    className="platform-tag-indicator" 
                    style={{ backgroundColor: getPlatformColor(asset.platform) + '15', color: getPlatformColor(asset.platform) }}
                  >
                    {asset.platform.slice(0, 2).toUpperCase()}
                  </div>
                  <div className="asset-meta-info">
                    <span className="asset-title">{asset.title}</span>
                    <div className="asset-subrow">
                      <span>v{asset.version || 1}</span>
                      <span>•</span>
                      <span>{asset.timestamp}</span>
                    </div>
                  </div>
                  <FiArrowRight className="icon-action-btn" />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Right Section: Shortcuts & Quick Settings */}
        <div className="db-card-panel">
          <h3 className="panel-section-title">Quick Actions</h3>
          <div className="platform-share-list">
            
            <div 
              className="platform-share-item" 
              onClick={() => onNavigate('brand-voice')}
              style={{ cursor: 'pointer', padding: '12px', border: '1px solid var(--color-border-light)', borderRadius: 'var(--radius-md)' }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <FiSliders style={{ color: 'var(--color-accent-warm)' }} />
                <div>
                  <h4 style={{ fontSize: '0.85rem', fontWeight: 500, margin: 0 }}>Configure Brand Voice</h4>
                  <p style={{ fontSize: '0.7rem', color: 'var(--color-text-muted)', margin: '2px 0 0 0' }}>Provide vocabulary guides for custom generation.</p>
                </div>
              </div>
            </div>

            <div 
              className="platform-share-item" 
              onClick={() => onNavigate('prompts')}
              style={{ cursor: 'pointer', padding: '12px', border: '1px solid var(--color-border-light)', borderRadius: 'var(--radius-md)' }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <FiFileText style={{ color: 'var(--color-accent)' }} />
                <div>
                  <h4 style={{ fontSize: '0.85rem', fontWeight: 500, margin: 0 }}>Prompt Templates</h4>
                  <p style={{ fontSize: '0.7rem', color: 'var(--color-text-muted)', margin: '2px 0 0 0' }}>Manage templates variables and reusable tags.</p>
                </div>
              </div>
            </div>

            <div 
              className="platform-share-item" 
              onClick={() => onNavigate('settings')}
              style={{ cursor: 'pointer', padding: '12px', border: '1px solid var(--color-border-light)', borderRadius: 'var(--radius-md)' }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <FiSliders />
                <div>
                  <h4 style={{ fontSize: '0.85rem', fontWeight: 500, margin: 0 }}>Developer API Keys</h4>
                  <p style={{ fontSize: '0.7rem', color: 'var(--color-text-muted)', margin: '2px 0 0 0' }}>Rotate secrets to automate scripts headless.</p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
