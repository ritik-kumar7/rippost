import { motion } from 'framer-motion';
import { FiCheck, FiInfo, FiAlertCircle, FiTrash2 } from 'react-icons/fi';

export default function NotificationsPanel({ 
  notifications, 
  onMarkRead, 
  onClearAll, 
  onClose 
}) {
  return (
    <motion.div 
      className="db-notif-panel"
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 15 }}
      transition={{ duration: 0.2 }}
    >
      <div className="db-notif-panel__header">
        <span className="title">Notifications</span>
        {notifications.length > 0 && (
          <button className="clear-btn" onClick={onClearAll} title="Clear All">
            <FiTrash2 />
            <span>Clear All</span>
          </button>
        )}
      </div>

      <div className="db-notif-panel__list">
        {notifications.length === 0 ? (
          <div className="empty-state">
            <FiInfo className="empty-icon" />
            <p>All caught up!</p>
            <span>No new notifications at this time.</span>
          </div>
        ) : (
          notifications.map((notif) => (
            <div 
              key={notif.id} 
              className={`notif-item ${notif.read ? 'notif-item--read' : ''} notif-item--${notif.type}`}
            >
              <div className="notif-item__icon">
                {notif.type === 'error' ? (
                  <FiAlertCircle className="icon-error" />
                ) : (
                  <FiInfo className="icon-info" />
                )}
              </div>
              <div className="notif-item__content">
                <p className="notif-text">{notif.text}</p>
                <span className="notif-time">{notif.time}</span>
              </div>
              {!notif.read && (
                <button 
                  className="notif-item__mark-read" 
                  onClick={() => onMarkRead(notif.id)}
                  title="Mark as read"
                >
                  <FiCheck />
                </button>
              )}
            </div>
          ))
        )}
      </div>
      <div className="db-notif-panel__footer">
        <button className="close-btn" onClick={onClose}>Close</button>
      </div>
    </motion.div>
  );
}
