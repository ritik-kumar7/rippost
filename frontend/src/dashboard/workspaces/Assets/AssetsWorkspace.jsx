import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiSearch, FiCopy, FiTrash2, FiClock, FiFileText, FiCheck, FiFolderMinus, FiExternalLink } from 'react-icons/fi';
import { marked } from 'marked';
import { 
  FaYoutube, 
  FaLinkedin, 
  FaXTwitter, 
  FaInstagram, 
  FaEnvelope,
  FaTiktok,
  FaReddit,
  FaThreads,
  FaMedium,
  FaSlack
} from 'react-icons/fa6';

const PLATFORM_ICONS = {
  youtube: { icon: FaYoutube, color: '#ff0000', label: 'YouTube' },
  linkedin: { icon: FaLinkedin, color: '#0a66c2', label: 'LinkedIn' },
  twitter: { icon: FaXTwitter, color: '#000000', label: 'Twitter (X)' },
  instagram: { icon: FaInstagram, color: '#e1306c', label: 'Instagram' },
  newsletter: { icon: FaEnvelope, color: '#ff9900', label: 'Newsletter' },
  tiktok: { icon: FaTiktok, color: '#ff0050', label: 'TikTok' },
  reddit: { icon: FaReddit, color: '#ff4500', label: 'Reddit' },
  medium: { icon: FaMedium, color: '#02b875', label: 'Medium' },
  threads: { icon: FaThreads, color: '#000000', label: 'Threads' },
  slack: { icon: FaSlack, color: '#4a154b', label: 'Slack' },
};

export default function AssetsWorkspace({ assets = [], onDeleteAsset, addNotification }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterPlatform, setFilterPlatform] = useState('all');
  const [selectedAsset, setSelectedAsset] = useState(null);
  const [copiedId, setCopiedId] = useState(null);

  const filteredAssets = assets.filter(asset => {
    const matchesSearch = asset.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          asset.content.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesPlatform = filterPlatform === 'all' || asset.platform === filterPlatform;
    return matchesSearch && matchesPlatform;
  });

  const handleCopy = (text, id) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    addNotification('Content copied to clipboard!', 'info');
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="db-workspace-assets">
      <div className="assets-layout">
        
        {/* Assets List Panel */}
        <div className="assets-list-panel">
          <div className="panel-header-search">
            <h2 className="workspace-title">Content Assets</h2>
            <p className="workspace-subtitle">Manage, edit, and organize all repurposed outputs here.</p>
            
            <div className="search-filter-row">
              <div className="search-input-box">
                <FiSearch />
                <input
                  type="text"
                  placeholder="Search assets..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>

              <select 
                className="platform-filter-select"
                value={filterPlatform}
                onChange={(e) => setFilterPlatform(e.target.value)}
              >
                <option value="all">All Channels</option>
                <option value="youtube">YouTube</option>
                <option value="linkedin">LinkedIn</option>
                <option value="twitter">Twitter (X)</option>
                <option value="instagram">Instagram</option>
                <option value="newsletter">Newsletter</option>
              </select>
            </div>
          </div>

          <div className="assets-list">
            {filteredAssets.length === 0 ? (
              <div className="list-empty-state">
                <FiFolderMinus />
                <span>No assets found</span>
                <p>Try clearing filters or generate new scripts using the AI Generator.</p>
              </div>
            ) : (
              filteredAssets.map(asset => {
                const platInfo = PLATFORM_ICONS[asset.platform] || { icon: FiFileText, color: '#888', label: 'Draft' };
                const Icon = platInfo.icon;
                const isSelected = selectedAsset?.id === asset.id;

                return (
                  <div
                    key={asset.id}
                    className={`asset-list-item ${isSelected ? 'asset-list-item--selected' : ''}`}
                    onClick={() => setSelectedAsset(asset)}
                  >
                    <div className="platform-tag-indicator" style={{ backgroundColor: platInfo.color }}>
                      <Icon className="icon-white" />
                    </div>
                    <div className="asset-meta-info">
                      <h4 className="asset-title">{asset.title}</h4>
                      <div className="asset-subrow">
                        <span className="platform-lbl">{platInfo.label}</span>
                        <span className="dot">•</span>
                        <span className="time-lbl">
                          <FiClock /> {asset.timestamp}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Detailed Inspector Pane */}
        <div className="assets-details-pane">
          <AnimatePresence mode="wait">
            {selectedAsset ? (
              <motion.div
                key={selectedAsset.id}
                className="details-pane-content"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.2 }}
              >
                <div className="pane-header">
                  <div className="pane-title-group">
                    <span className="badge-platform" style={{ 
                      backgroundColor: (PLATFORM_ICONS[selectedAsset.platform]?.color || '#888') + '15',
                      color: PLATFORM_ICONS[selectedAsset.platform]?.color
                    }}>
                      {PLATFORM_ICONS[selectedAsset.platform]?.label}
                    </span>
                    <h3 className="asset-full-title">{selectedAsset.title}</h3>
                    <p className="meta-time">Created on {selectedAsset.timestamp} • Version {selectedAsset.version || 1}</p>
                  </div>

                  <div className="pane-actions">
                    <button 
                      className="pane-btn-action" 
                      onClick={() => handleCopy(selectedAsset.content, selectedAsset.id)}
                      title="Copy content"
                    >
                      {copiedId === selectedAsset.id ? <FiCheck style={{ color: 'green' }} /> : <FiCopy />}
                      <span>Copy</span>
                    </button>
                    <button 
                      className="pane-btn-action pane-btn-action--danger" 
                      onClick={() => {
                        onDeleteAsset(selectedAsset.id);
                        setSelectedAsset(null);
                        addNotification('Asset deleted permanently.', 'info');
                      }}
                      title="Delete asset"
                    >
                      <FiTrash2 />
                      <span>Delete</span>
                    </button>
                  </div>
                </div>

                <div className="pane-body">
                  <div className="asset-content-card">
                    <div className="card-lbl">REPURPOSED OUTPUT</div>
                    <div 
                      className="card-text-body rendered-markdown"
                      dangerouslySetInnerHTML={{ __html: marked.parse(selectedAsset.content || '') }}
                    />
                  </div>

                  {selectedAsset.source && (
                    <div className="asset-content-card source-card">
                      <div className="card-lbl">ORIGINAL INPUT</div>
                      <p className="card-text-body text-secondary">{selectedAsset.source}</p>
                    </div>
                  )}
                </div>

                <div className="pane-footer">
                  <div className="engine-info">
                    <span>Model: {selectedAsset.model || 'Gemini 1.5 Flash'}</span>
                    <span>Tone: {selectedAsset.tone || 'storyteller'}</span>
                  </div>
                  <button className="external-publish-btn" onClick={() => addNotification('Publishing features will be integrated when the backend goes live!', 'info')}>
                    <FiExternalLink />
                    <span>Publish Draft</span>
                  </button>
                </div>
              </motion.div>
            ) : (
              <div className="details-empty-state">
                <FiFileText />
                <h3>Select an Asset</h3>
                <p>Click on any asset from the sidebar to inspect content, copy text, view version details, or manage publishing drafts.</p>
              </div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </div>
  );
}
