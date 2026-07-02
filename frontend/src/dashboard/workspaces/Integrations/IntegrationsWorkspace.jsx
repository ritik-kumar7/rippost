import { useState } from 'react';
import { 
  FaYoutube, 
  FaLinkedin, 
  FaXTwitter, 
  FaInstagram, 
  FaEnvelope, 
  FaSlack, 
  FaDiscord 
} from 'react-icons/fa6';
import { FiLink, FiLink2, FiFolderPlus } from 'react-icons/fi';

const INTEGRATIONS_LIST = [
  { id: 'youtube', name: 'YouTube API Channel', category: 'Publishing', icon: FaYoutube, color: '#ff0000', desc: 'Allows direct exporting and scheduling of video description scripts.' },
  { id: 'linkedin', name: 'LinkedIn Personal/Page', category: 'Social Media', icon: FaLinkedin, color: '#0a66c2', desc: 'Auto-publish professional, formatted text post scripts.' },
  { id: 'twitter', name: 'Twitter (X) Profile', category: 'Social Media', icon: FaXTwitter, color: '#000000', desc: 'Automate thread structures directly to your target handle.' },
  { id: 'instagram', name: 'Instagram Creator', category: 'Social Media', icon: FaInstagram, color: '#e1306c', desc: 'Post reels captions and schedule asset descriptions.' },
  { id: 'slack', name: 'Slack Workplace', category: 'Collaboration', icon: FaSlack, color: '#4a154b', desc: 'Push generated drafts to channel feeds for editor feedback.' },
  { id: 'discord', name: 'Discord Webhooks', category: 'Collaboration', icon: FaDiscord, color: '#5865f2', desc: 'Stream script details into creator organization Discord servers.' },
];

export default function IntegrationsWorkspace({ addNotification }) {
  const [connections, setConnections] = useState({
    linkedin: true,
    twitter: false,
    youtube: false,
    instagram: false,
    slack: false,
    discord: false
  });

  const toggleConnection = (id) => {
    const isConnected = connections[id];
    setConnections(prev => ({
      ...prev,
      [id]: !isConnected
    }));

    if (!isConnected) {
      addNotification(`Connected ${id.toUpperCase()} account successfully!`, 'info');
    } else {
      addNotification(`Disconnected ${id.toUpperCase()} account.`, 'info');
    }
  };

  return (
    <div className="db-workspace-integrations">
      <div className="workspace-header-simple">
        <h2 className="workspace-title">Connected Integrations</h2>
        <p className="workspace-subtitle">Authorize social accounts and development channels to automate direct content publishing.</p>
      </div>

      <div className="integrations-grid">
        {INTEGRATIONS_LIST.map((intg) => {
          const Icon = intg.icon;
          const isConnected = connections[intg.id];

          return (
            <div key={intg.id} className="integration-card">
              <div className="integration-card__header">
                <div className="platform-icon-circle" style={{ 
                  backgroundColor: intg.color + '10',
                  color: intg.color
                }}>
                  <Icon />
                </div>
                <span className="intg-category">{intg.category}</span>
              </div>

              <div className="integration-card__body">
                <h3 className="intg-name">{intg.name}</h3>
                <p className="intg-desc">{intg.desc}</p>
              </div>

              <div className="integration-card__footer">
                <span className={`status-badge ${isConnected ? 'status-badge--connected' : 'status-badge--disconnected'}`}>
                  {isConnected ? 'Connected' : 'Disconnected'}
                </span>
                
                <button 
                  className={`connect-btn ${isConnected ? 'connect-btn--disconnect' : 'connect-btn--connect'}`}
                  onClick={() => toggleConnection(intg.id)}
                >
                  <FiLink2 />
                  <span>{isConnected ? 'Disconnect' : 'Connect'}</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
