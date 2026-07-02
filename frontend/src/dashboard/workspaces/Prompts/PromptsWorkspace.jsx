import { useState } from 'react';
import { FiPlus, FiBookOpen, FiCopy, FiCheck, FiTrash2, FiEdit2 } from 'react-icons/fi';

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

export default function PromptsWorkspace({ templates = DEFAULT_TEMPLATES, onSaveTemplate, onDeleteTemplate, addNotification }) {
  const [activeTab, setActiveTab] = useState('all');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [copiedId, setCopiedId] = useState(null);

  // New Prompt Form States
  const [newTitle, setNewTitle] = useState('');
  const [newDesc, setNewDesc] = useState('');
  const [newContent, setNewContent] = useState('');
  const [newCategory, setNewCategory] = useState('General');

  const handleCopy = (content, id) => {
    navigator.clipboard.writeText(content);
    setCopiedId(id);
    addNotification('Prompt template copied!', 'info');
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleCreate = (e) => {
    e.preventDefault();
    if (!newTitle || !newContent) {
      addNotification('Please enter a title and prompt content.', 'error');
      return;
    }

    // Automatically parse variables from prompt content (e.g. anything inside curly braces {variable})
    const varRegex = /\{([^}]+)\}/g;
    const detectedVars = [];
    let match;
    while ((match = varRegex.exec(newContent)) !== null) {
      if (!detectedVars.includes(match[1])) {
        detectedVars.push(match[1]);
      }
    }

    const newTemplate = {
      id: `tpl-${Date.now()}`,
      title: newTitle,
      description: newDesc,
      content: newContent,
      variables: detectedVars,
      category: newCategory
    };

    onSaveTemplate(newTemplate);
    addNotification('Template created successfully!', 'info');
    
    // Reset Form
    setNewTitle('');
    setNewDesc('');
    setNewContent('');
    setNewCategory('General');
    setShowCreateModal(false);
  };

  const categories = ['all', ...new Set(templates.map(t => t.category))];
  const filteredTemplates = activeTab === 'all' 
    ? templates 
    : templates.filter(t => t.category === activeTab);

  return (
    <div className="db-workspace-prompts">
      <div className="prompts-header-row">
        <div>
          <h2 className="workspace-title">Prompt Template Library</h2>
          <p className="workspace-subtitle">Store custom system instructions, templates, and dynamic variables.</p>
        </div>
        <button className="db-primary-btn" onClick={() => setShowCreateModal(true)}>
          <FiPlus />
          <span>New Template</span>
        </button>
      </div>

      {/* Category Tabs */}
      <div className="prompts-tabs">
        {categories.map(cat => (
          <button
            key={cat}
            className={`prompt-category-tab ${activeTab === cat ? 'active' : ''}`}
            onClick={() => setActiveTab(cat)}
          >
            {cat.charAt(0).toUpperCase() + cat.slice(1)}
          </button>
        ))}
      </div>

      {/* Prompt Grid */}
      <div className="prompts-grid">
        {filteredTemplates.map((tpl) => (
          <div key={tpl.id} className="prompt-card">
            <div className="prompt-card__header">
              <span className="prompt-badge">{tpl.category}</span>
              <div className="prompt-card__actions">
                <button className="icon-action-btn" onClick={() => handleCopy(tpl.content, tpl.id)} title="Copy Template text">
                  {copiedId === tpl.id ? <FiCheck style={{ color: 'green' }} /> : <FiCopy />}
                </button>
                {tpl.id.startsWith('tpl-') && tpl.id !== 'tpl-1' && tpl.id !== 'tpl-2' && tpl.id !== 'tpl-3' && (
                  <button className="icon-action-btn icon-action-btn--danger" onClick={() => onDeleteTemplate(tpl.id)} title="Delete Template">
                    <FiTrash2 />
                  </button>
                )}
              </div>
            </div>

            <div className="prompt-card__body">
              <h3 className="prompt-title">{tpl.title}</h3>
              <p className="prompt-desc">{tpl.description}</p>
              <div className="prompt-content-preview">
                <code>{tpl.content}</code>
              </div>
            </div>

            {tpl.variables.length > 0 && (
              <div className="prompt-card__footer">
                <span className="variables-lbl">Variables:</span>
                <div className="variables-list">
                  {tpl.variables.map(v => (
                    <span key={v} className="variable-pill">{"{" + v + "}"}</span>
                  ))}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Create Modal overlay */}
      {showCreateModal && (
        <div className="db-modal-overlay" onClick={() => setShowCreateModal(false)}>
          <div className="db-modal" onClick={(e) => e.stopPropagation()}>
            <div className="db-modal__header">
              <h3>Create Custom Template</h3>
              <button className="close-x" onClick={() => setShowCreateModal(false)}>×</button>
            </div>
            
            <form onSubmit={handleCreate} className="db-modal__form">
              <div className="form-group">
                <label className="form-label">Template Title</label>
                <input 
                  type="text" 
                  className="db-input"
                  placeholder="e.g. Twitter Hook Creator"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Description</label>
                <input 
                  type="text" 
                  className="db-input"
                  placeholder="e.g. Generate attention grabbers for thread posts"
                  value={newDesc}
                  onChange={(e) => setNewDesc(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Category</label>
                <input 
                  type="text" 
                  className="db-input"
                  placeholder="e.g. Twitter, YouTube, SEO"
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value)}
                />
              </div>

              <div className="form-group">
                <div className="label-helper-row">
                  <label className="form-label">Prompt Template Text</label>
                  <span className="helper-text">Use {"{variable_name}"} to define dynamic inputs.</span>
                </div>
                <textarea 
                  className="db-textarea db-textarea--modal"
                  placeholder="Write prompt instructions... Use variables like {topic} or {audience}."
                  value={newContent}
                  onChange={(e) => setNewContent(e.target.value)}
                  required
                />
              </div>

              <div className="db-modal__footer">
                <button type="button" className="db-secondary-btn" onClick={() => setShowCreateModal(false)}>
                  Cancel
                </button>
                <button type="submit" className="db-primary-btn">
                  Create Template
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
