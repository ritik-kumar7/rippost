import { useState } from 'react';
import { FiSave, FiAward, FiMessageSquare, FiAlertCircle } from 'react-icons/fi';

export default function BrandVoiceWorkspace({ brandProfile = {}, onSaveBrandProfile, addNotification }) {
  const [name, setName] = useState(brandProfile.name || 'RipPost Tech');
  const [description, setDescription] = useState(brandProfile.description || 'AI content repurposing tools for Indian creators.');
  const [voice, setVoice] = useState(brandProfile.voice || 'Professional, informative, but highly approachable.');
  const [tone, setTone] = useState(brandProfile.tone || 'Excited, Developer-focused, builder-vibe');
  const [audience, setAudience] = useState(brandProfile.audience || 'Tech-savvy developers, startup founders, content creators');
  
  // Vocabulary rules
  const [wordsToAvoid, setWordsToAvoid] = useState(brandProfile.wordsToAvoid || 'delve, landscape, synergize, revolutionary');
  const [wordsToPrefer, setWordsToPrefer] = useState(brandProfile.wordsToPrefer || 'build, ship, fast, affordable, creator-first');
  const [ctaStyle, setCtaStyle] = useState(brandProfile.ctaStyle || 'Direct link to sandbox or pricing, no pressure, honest copy');

  const handleSave = (e) => {
    e.preventDefault();
    onSaveBrandProfile({
      name,
      description,
      voice,
      tone,
      audience,
      wordsToAvoid,
      wordsToPrefer,
      ctaStyle
    });
    addNotification('Brand voice profile saved! This is now integrated with the AI Generator.', 'info');
  };

  return (
    <div className="db-workspace-brandvoice">
      <div className="workspace-header-simple">
        <h2 className="workspace-title">Brand Voice Profile</h2>
        <p className="workspace-subtitle">Configure brand rules, tones, and vocabulary requirements. The AI Generator automatically incorporates these rules.</p>
      </div>

      <div className="brandvoice-layout">
        <form onSubmit={handleSave} className="brandvoice-form">
          <div className="db-card-panel">
            <h3 className="section-card-title">
              <FiMessageSquare />
              <span>Core Brand Context</span>
            </h3>

            <div className="form-group">
              <label className="form-label">Brand Name</label>
              <input 
                type="text" 
                className="db-input" 
                value={name} 
                onChange={(e) => setName(e.target.value)} 
                placeholder="e.g. Acme Corp"
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Brand Description</label>
              <textarea 
                className="db-textarea" 
                value={description} 
                onChange={(e) => setDescription(e.target.value)} 
                placeholder="Brief summary of your company, product, or channel..."
              />
            </div>

            <div className="form-grid-two">
              <div className="form-group">
                <label className="form-label">Target Audience</label>
                <input 
                  type="text" 
                  className="db-input" 
                  value={audience} 
                  onChange={(e) => setAudience(e.target.value)} 
                  placeholder="e.g. B2B marketers, teenagers, fitness enthusiasts"
                />
              </div>

              <div className="form-group">
                <label className="form-label">Writing Vibe / Personality</label>
                <input 
                  type="text" 
                  className="db-input" 
                  value={voice} 
                  onChange={(e) => setVoice(e.target.value)} 
                  placeholder="e.g. Minimalist, quirky, scientific, energetic"
                />
              </div>
            </div>
          </div>

          <div className="db-card-panel">
            <h3 className="section-card-title">
              <FiAward />
              <span>Vocabulary & Call To Actions</span>
            </h3>

            <div className="form-group">
              <div className="label-helper-row">
                <label className="form-label">Words/Phrases to Avoid</label>
                <span className="helper-text">Separated by commas</span>
              </div>
              <input 
                type="text" 
                className="db-input" 
                value={wordsToAvoid} 
                onChange={(e) => setWordsToAvoid(e.target.value)} 
                placeholder="e.g. revolutionary, leverage, paradigm shift, delve"
              />
              <span className="input-tip">
                <FiAlertCircle /> Common AI cliches to strip from output scripts.
              </span>
            </div>

            <div className="form-group">
              <div className="label-helper-row">
                <label className="form-label">Words/Phrases to Prefer</label>
                <span className="helper-text">Separated by commas</span>
              </div>
              <input 
                type="text" 
                className="db-input" 
                value={wordsToPrefer} 
                onChange={(e) => setWordsToPrefer(e.target.value)} 
                placeholder="e.g. ship, build, open-source, fast, clean"
              />
            </div>

            <div className="form-group">
              <label className="form-label">Default CTA (Call to Action) Style</label>
              <textarea 
                className="db-textarea db-textarea--short" 
                value={ctaStyle} 
                onChange={(e) => setCtaStyle(e.target.value)} 
                placeholder="e.g. Keep it conversational. Suggest subscribing to our newsletter for weekly tips."
              />
            </div>

            <div className="form-footer-action">
              <button type="submit" className="db-primary-btn">
                <FiSave />
                <span>Save Profile Guidelines</span>
              </button>
            </div>
          </div>
        </form>

        {/* Info panel */}
        <div className="brandvoice-info-panel">
          <div className="info-card">
            <h4>How it works</h4>
            <p>Every time you hit <strong>"Repurpose Content"</strong> in the generator, RipPost reads this profile and appends it to the system prompts sent to Gemini.</p>
            <p>This guarantees that the generated scripts always mention your correct company name, target your exact audience, write with your specific vibe, and respect vocabulary limits (like avoiding repetitive AI phrases like <i>"delve"</i> or <i>"revolutionary"</i>).</p>
          </div>
          <div className="info-card info-card--outline">
            <h4>Live Voice Sandbox</h4>
            <p className="voice-status">Status: <strong>Active & Syncing</strong></p>
            <p className="voice-summary">RipPost Generator will write in a <strong>{tone || 'custom'}</strong> tone targeting <strong>{audience || 'your audience'}</strong>.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
