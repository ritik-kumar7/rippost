import { useState, useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FiSearch, FiZap, FiFolder, FiMic, FiBookOpen, FiSettings, FiFileText, FiGrid } from 'react-icons/fi';
import { HiSparkles } from 'react-icons/hi2';

export default function CommandPalette({ isOpen, onClose, onAction }) {
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);

  const commands = [
    { id: 'go-overview', name: 'Go to Overview', category: 'Navigation', icon: FiGrid, action: () => onAction('nav', 'overview') },
    { id: 'go-generator', name: 'Go to AI Generator', category: 'Navigation', icon: HiSparkles, action: () => onAction('nav', 'generator') },
    { id: 'go-assets', name: 'Go to Content Assets', category: 'Navigation', icon: FiFolder, action: () => onAction('nav', 'assets') },
    { id: 'go-prompts', name: 'Go to Prompt Library', category: 'Navigation', icon: FiBookOpen, action: () => onAction('nav', 'prompts') },
    { id: 'go-brand-voice', name: 'Go to Brand Voice Settings', category: 'Navigation', icon: FiMic, action: () => onAction('nav', 'brand-voice') },
    { id: 'go-settings', name: 'Go to Workspace Settings', category: 'Navigation', icon: FiSettings, action: () => onAction('nav', 'settings') },
    { id: 'upgrade-credits', name: 'Add More Credits', category: 'Credits', icon: FiZap, action: () => onAction('upgrade') },
    { id: 'new-draft', name: 'Create New AI Script Draft', category: 'Quick Action', icon: FiFileText, action: () => onAction('new-draft') },
  ];

  // Auto focus input on open
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => {
        inputRef.current?.focus();
      }, 50);
    } else {
      setQuery('');
    }
  }, [isOpen]);

  // Handle outside click & escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  const filteredCommands = query
    ? commands.filter(cmd => cmd.name.toLowerCase().includes(query.toLowerCase()))
    : commands;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="db-cmd-palette-overlay" onClick={onClose}>
          <motion.div 
            className="db-cmd-palette"
            onClick={(e) => e.stopPropagation()}
            initial={{ opacity: 0, scale: 0.97, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -20 }}
            transition={{ duration: 0.15, ease: 'easeOut' }}
          >
            {/* Input Box */}
            <div className="db-cmd-palette__input-wrapper">
              <FiSearch className="search-icon" />
              <input
                ref={inputRef}
                type="text"
                placeholder="Type a command or search..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="db-cmd-palette__input"
              />
              <span className="esc-hint">ESC</span>
            </div>

            {/* Commands List */}
            <div className="db-cmd-palette__list">
              {filteredCommands.length === 0 ? (
                <div className="no-results">No results found for "{query}"</div>
              ) : (
                filteredCommands.map((cmd) => {
                  const Icon = cmd.icon;
                  return (
                    <button
                      key={cmd.id}
                      className="db-cmd-palette__item"
                      onClick={() => {
                        cmd.action();
                        onClose();
                      }}
                    >
                      <div className="item-label-group">
                        <Icon className="item-icon" />
                        <span>{cmd.name}</span>
                      </div>
                      <span className="item-category">{cmd.category}</span>
                    </button>
                  );
                })
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
