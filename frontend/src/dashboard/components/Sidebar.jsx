import { motion } from 'framer-motion';
import { 
  FiZap, 
  FiFolder, 
  FiMic, 
  FiBookOpen, 
  FiBarChart2, 
  FiLink, 
  FiSettings,
  FiChevronDown,
  FiPlus,
  FiUser,
  FiGrid,
  FiChevronsLeft,
  FiChevronsRight,
  FiX
} from 'react-icons/fi';
import { HiSparkles } from 'react-icons/hi2';

export default function Sidebar({ 
  activeWorkspace, 
  onWorkspaceChange, 
  credits,
  isCollapsed,
  onToggleCollapse,
  isOpen,
  onClose
}) {
  const menuItems = [
    { id: 'overview', label: 'Overview', icon: FiGrid },
    { id: 'generator', label: 'AI Generator', icon: HiSparkles },
    { id: 'assets', label: 'Content Assets', icon: FiFolder },
    { id: 'prompts', label: 'Prompt Library', icon: FiBookOpen },
    { id: 'brand-voice', label: 'Brand Voice', icon: FiMic },
    { id: 'analytics', label: 'Analytics & Logs', icon: FiBarChart2 },
    { id: 'integrations', label: 'Integrations', icon: FiLink },
  ];

  return (
    <aside className={`db-sidebar ${isCollapsed ? 'db-sidebar--collapsed' : ''} ${isOpen ? 'db-sidebar--open' : ''}`}>
      {/* Workspace Switcher Header */}
      <div className="db-sidebar__header">
        <div className="db-sidebar__logo">
          <div className="db-logo-icon">RP</div>
          <div className="db-sidebar__org">
            <span className="db-org-name">My Workspace</span>
            <span className="db-org-plan">Pro Member</span>
          </div>
        </div>
        <button 
          className="db-sidebar__collapse-btn" 
          onClick={window.innerWidth < 768 ? onClose : onToggleCollapse}
          title={isCollapsed ? "Expand Sidebar" : "Collapse Sidebar"}
        >
          {window.innerWidth < 768 ? <FiX /> : (isCollapsed ? <FiChevronsRight /> : <FiChevronsLeft />)}
        </button>
      </div>

      {/* Navigation Menu */}
      <nav className="db-sidebar__nav">
        <div className="db-sidebar__group-label">WORKSPACE</div>
        <ul className="db-sidebar__menu">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeWorkspace === item.id;
            return (
              <li key={item.id}>
                <button
                  className={`db-sidebar__menu-item ${isActive ? 'db-sidebar__menu-item--active' : ''}`}
                  onClick={() => {
                    onWorkspaceChange(item.id);
                    if (window.innerWidth < 768 && onClose) onClose();
                  }}
                >
                  <Icon className="menu-icon" />
                  <span className="menu-label">{item.label}</span>
                  {isActive && (
                    <motion.div
                      layoutId="sidebar-active-indicator"
                      className="menu-active-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Credit Engine Status */}
      <div className="db-sidebar__credits">
        <div className="db-sidebar__credits-header">
          <div className="db-credits-title">
            <FiZap className="credits-icon-flash" />
            <span>Credits Remaining</span>
          </div>
          <span className="db-credits-count">{credits} / 500</span>
        </div>
        <div className="db-credits-bar">
          <div 
            className="db-credits-bar-fill" 
            style={{ width: `${(credits / 500) * 100}%` }}
          />
        </div>
        <p className="db-credits-sub">Resets on Jul 20, 2026</p>
      </div>

      {/* Footer Profile */}
      <div className="db-sidebar__footer">
        <div className="db-profile" style={{ flex: 1, minWidth: 0 }}>
          <div className="db-profile__avatar">
            <FiUser />
          </div>
          <div className="db-profile__info" style={{ minWidth: 0 }}>
            <span className="db-profile__name" style={{ display: 'block', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>Ritik Sharma</span>
            <span className="db-profile__email" style={{ display: 'block', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>ritik@rippost.com</span>
          </div>
        </div>
        <div className="db-sidebar__footer-actions">
          <button 
            className={`db-sidebar__footer-action-btn ${activeWorkspace === 'settings' ? 'active' : ''}`}
            onClick={() => {
              onWorkspaceChange('settings');
              if (window.innerWidth < 768 && onClose) onClose();
            }}
            title="Settings & Billing"
          >
            <FiSettings size={15} />
          </button>
          <a href="#/" className="db-logout-btn" title="Exit Dashboard">
            Exit
          </a>
        </div>
      </div>
    </aside>
  );
}
