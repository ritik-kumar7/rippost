import { useState } from 'react';
import { FiBell, FiSearch, FiZap, FiPlus, FiMenu } from 'react-icons/fi';
import NotificationsPanel from './NotificationsPanel';

export default function Header({ 
  onSearchClick, 
  notifications, 
  onMarkNotificationRead, 
  onClearNotifications,
  onUpgradeClick,
  credits,
  onMenuClick
}) {
  const [showNotifications, setShowNotifications] = useState(false);
  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <header className="db-header">
      <button className="db-header__menu-btn" onClick={onMenuClick} aria-label="Toggle Sidebar menu">
        <FiMenu />
      </button>

      {/* Global Search Bar Trigger */}
      <div className="db-header__search-trigger" onClick={onSearchClick}>
        <FiSearch className="search-icon" />
        <span className="search-placeholder">Search assets, prompts, settings...</span>
        <span className="search-shortcut">⌘K</span>
      </div>

      {/* Header Actions */}
      <div className="db-header__actions">
        {/* Quick Upgrade Button */}
        <button className="db-header__upgrade-btn" onClick={onUpgradeClick}>
          <FiZap />
          <span>Get More Credits</span>
        </button>

        {/* Notifications Icon with Dropdown */}
        <div className="db-header__notif-wrapper">
          <button 
            className={`db-header__notif-btn ${unreadCount > 0 ? 'db-header__notif-btn--has-unread' : ''}`}
            onClick={() => setShowNotifications(!showNotifications)}
            aria-label="Toggle notifications"
          >
            <FiBell />
            {unreadCount > 0 && <span className="notif-badge">{unreadCount}</span>}
          </button>

          {showNotifications && (
            <NotificationsPanel 
              notifications={notifications}
              onMarkRead={onMarkNotificationRead}
              onClearAll={onClearNotifications}
              onClose={() => setShowNotifications(false)}
            />
          )}
        </div>
      </div>
    </header>
  );
}
