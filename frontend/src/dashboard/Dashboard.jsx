import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import CommandPalette from './components/CommandPalette';
import OverviewWorkspace from './workspaces/Overview/OverviewWorkspace';
import GeneratorWorkspace from './workspaces/Generator/GeneratorWorkspace';
import AssetsWorkspace from './workspaces/Assets/AssetsWorkspace';
import PromptsWorkspace from './workspaces/Prompts/PromptsWorkspace';
import BrandVoiceWorkspace from './workspaces/BrandVoice/BrandVoiceWorkspace';
import AnalyticsWorkspace from './workspaces/Analytics/AnalyticsWorkspace';
import IntegrationsWorkspace from './workspaces/Integrations/IntegrationsWorkspace';
import SettingsWorkspace from './workspaces/Settings/SettingsWorkspace';
import './Dashboard.css';

const DEFAULT_TEMPLATES = [
  {
    id: 'tpl-1',
    title: 'Viral Hook Generator',
    description: 'Generates 5 attention-grabbing hooks based on target topic and audience.',
    content: 'Act as a professional viral marketer. Write 5 hooks for {platform} on the topic of "{topic}". The target audience is {audience}. Ensure the tone is {tone}.',
    variables: ['platform', 'topic', 'audience', 'tone'],
    category: 'Hooks'
  },
  {
    id: 'tpl-2',
    title: 'YouTube Explainer Structure',
    description: 'Structures a complex tutorial or topic into an easy-to-follow video outline.',
    content: 'Outline a YouTube video explaining "{topic}" in a step-by-step format. Include timestamp cues, visual descriptions, and narrator script sections.',
    variables: ['topic'],
    category: 'YouTube'
  },
  {
    id: 'tpl-3',
    title: 'LinkedIn Authority Post',
    description: 'Transform raw data or text into an industry authority write-up with spacing.',
    content: 'Re-engineer this text: "{topic}" into an authoritative LinkedIn post. Use bold hooks, bullet points for readability, and a powerful CTA at the end.',
    variables: ['topic'],
    category: 'LinkedIn'
  }
];

export default function Dashboard() {
  const [activeWorkspace, setActiveWorkspace] = useState('overview');
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const [credits, setCredits] = useState(() => {
    const saved = localStorage.getItem('rippost_credits');
    return saved ? parseInt(saved, 10) : 380;
  });

  const [assets, setAssets] = useState(() => {
    const saved = localStorage.getItem('rippost_assets');
    return saved ? JSON.parse(saved) : [];
  });

  const [brandProfile, setBrandProfile] = useState(() => {
    const saved = localStorage.getItem('rippost_brand');
    return saved ? JSON.parse(saved) : {
      name: 'RipPost Tech',
      description: 'AI content repurposing tools for Indian creators.',
      voice: 'Professional, informative, but highly approachable.',
      tone: 'Excited, Developer-focused, builder-vibe',
      audience: 'Tech-savvy developers, startup founders, content creators',
      wordsToAvoid: 'delve, landscape, synergize, revolutionary',
      wordsToPrefer: 'build, ship, fast, affordable, creator-first',
      ctaStyle: 'Direct link to sandbox or pricing, no pressure, honest copy'
    };
  });

  const [promptTemplates, setPromptTemplates] = useState(() => {
    const saved = localStorage.getItem('rippost_prompts');
    return saved ? JSON.parse(saved) : DEFAULT_TEMPLATES;
  });

  const [notifications, setNotifications] = useState([
    { id: 'notif-1', text: 'Welcome to RipPost Dashboard! Explore AI generator settings.', read: false, time: 'Just now', type: 'info' }
  ]);

  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);

  // Sync to local storage
  useEffect(() => {
    localStorage.setItem('rippost_credits', credits.toString());
  }, [credits]);

  useEffect(() => {
    localStorage.setItem('rippost_assets', JSON.stringify(assets));
  }, [assets]);

  useEffect(() => {
    localStorage.setItem('rippost_brand', JSON.stringify(brandProfile));
  }, [brandProfile]);

  useEffect(() => {
    localStorage.setItem('rippost_prompts', JSON.stringify(promptTemplates));
  }, [promptTemplates]);

  // Bind Keyboard Shortcut Ctrl+K / Cmd+K
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setCommandPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const addNotification = (text, type = 'info') => {
    const newNotif = {
      id: `notif-${Date.now()}`,
      text,
      read: false,
      time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
      type
    };
    setNotifications(prev => [newNotif, ...prev]);
  };

  const handleMarkNotificationRead = (id) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const handleClearNotifications = () => {
    setNotifications([]);
  };

  const handleDeductCredits = (amount) => {
    setCredits(prev => Math.max(0, prev - amount));
  };

  const handleSaveAsset = (newAsset) => {
    setAssets(prev => [newAsset, ...prev]);
  };

  const handleDeleteAsset = (id) => {
    setAssets(prev => prev.filter(a => a.id !== id));
  };

  const handleSaveTemplate = (newTpl) => {
    setPromptTemplates(prev => [newTpl, ...prev]);
  };

  const handleDeleteTemplate = (id) => {
    setPromptTemplates(prev => prev.filter(t => t.id !== id));
  };

  const handleSaveBrandProfile = (profile) => {
    setBrandProfile(profile);
  };

  // Command Palette Action Handler
  const handleCommandAction = (type, target) => {
    if (type === 'nav') {
      setActiveWorkspace(target);
      addNotification(`Navigated to ${target.replace('-', ' ').toUpperCase()}`, 'info');
    } else if (type === 'upgrade') {
      setShowUpgradeModal(true);
    } else if (type === 'new-draft') {
      setActiveWorkspace('generator');
      addNotification('Write your new draft content on the generator console.', 'info');
    }
  };

  return (
    <div className="db-layout-container">
      {/* 1. Sidebar Nav */}
      <Sidebar 
        activeWorkspace={activeWorkspace} 
        onWorkspaceChange={setActiveWorkspace}
        credits={credits}
        isCollapsed={isSidebarCollapsed}
        onToggleCollapse={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
        isOpen={isMobileSidebarOpen}
        onClose={() => setIsMobileSidebarOpen(false)}
      />

      {/* Mobile Sidebar overlay backdrop */}
      {isMobileSidebarOpen && (
        <div className="db-sidebar-overlay" onClick={() => setIsMobileSidebarOpen(false)} />
      )}

      {/* 2. Main Content Wrapper */}
      <div className="db-main-wrapper">
        <Header 
          onSearchClick={() => setCommandPaletteOpen(true)}
          notifications={notifications}
          onMarkNotificationRead={handleMarkNotificationRead}
          onClearNotifications={handleClearNotifications}
          onUpgradeClick={() => setShowUpgradeModal(true)}
          credits={credits}
          onMenuClick={() => setIsMobileSidebarOpen(true)}
        />

        {/* Dynamic Workspace Container */}
        <main className="db-content-container">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeWorkspace}
              className="db-workspace-motion-wrapper"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.25, ease: 'easeInOut' }}
            >
              {activeWorkspace === 'overview' && (
                <OverviewWorkspace 
                  assets={assets}
                  credits={credits}
                  onNavigate={setActiveWorkspace}
                  addNotification={addNotification}
                />
              )}
              {activeWorkspace === 'generator' && (
                <GeneratorWorkspace 
                  onSaveAsset={handleSaveAsset}
                  deductCredits={handleDeductCredits}
                  addNotification={addNotification}
                  brandProfile={brandProfile}
                  promptTemplates={promptTemplates}
                />
              )}
              {activeWorkspace === 'assets' && (
                <AssetsWorkspace 
                  assets={assets}
                  onDeleteAsset={handleDeleteAsset}
                  addNotification={addNotification}
                />
              )}
              {activeWorkspace === 'prompts' && (
                <PromptsWorkspace 
                  templates={promptTemplates}
                  onSaveTemplate={handleSaveTemplate}
                  onDeleteTemplate={handleDeleteTemplate}
                  addNotification={addNotification}
                />
              )}
              {activeWorkspace === 'brand-voice' && (
                <BrandVoiceWorkspace 
                  brandProfile={brandProfile}
                  onSaveBrandProfile={handleSaveBrandProfile}
                  addNotification={addNotification}
                />
              )}
              {activeWorkspace === 'analytics' && (
                <AnalyticsWorkspace 
                  assets={assets}
                  creditsRemaining={credits}
                />
              )}
              {activeWorkspace === 'integrations' && (
                <IntegrationsWorkspace 
                  addNotification={addNotification}
                />
              )}
              {activeWorkspace === 'settings' && (
                <SettingsWorkspace 
                  addNotification={addNotification}
                />
              )}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      {/* 3. Command Palette Overlay */}
      <CommandPalette 
        isOpen={commandPaletteOpen}
        onClose={() => setCommandPaletteOpen(false)}
        onAction={handleCommandAction}
      />

      {/* 4. Upgrade Credits Modal */}
      {showUpgradeModal && (
        <div className="db-modal-overlay" onClick={() => setShowUpgradeModal(false)}>
          <div className="db-modal upgrade-modal" onClick={(e) => e.stopPropagation()}>
            <div className="db-modal__header">
              <h3>Replenish Workspace Credits</h3>
              <button className="close-x" onClick={() => setShowUpgradeModal(false)}>×</button>
            </div>
            <div className="db-modal__body text-center">
              <div className="upgrade-icon-box">⚡</div>
              <h4>Add Credits Instantly</h4>
              <p>Keep your content pipeline flowing. Refill credit units to continue running AI repurposing generations.</p>
              
              <div className="credit-packages-grid">
                <div className="package-card" onClick={() => {
                  setCredits(prev => prev + 100);
                  addNotification('Added 100 Credits to balance! (Simulated purchase)', 'info');
                  setShowUpgradeModal(false);
                }}>
                  <span className="pack-name">Starter Refill</span>
                  <h4 className="pack-credits">+100 Credits</h4>
                  <span className="pack-price">$9.00</span>
                </div>
                
                <div className="package-card package-card--popular" onClick={() => {
                  setCredits(prev => prev + 500);
                  addNotification('Added 500 Credits to balance! (Simulated purchase)', 'info');
                  setShowUpgradeModal(false);
                }}>
                  <span className="popular-badge">BEST VALUE</span>
                  <span className="pack-name">Creator Boost</span>
                  <h4 className="pack-credits">+500 Credits</h4>
                  <span className="pack-price">$29.00</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
