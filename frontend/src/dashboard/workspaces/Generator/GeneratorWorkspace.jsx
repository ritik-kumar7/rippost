import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiEdit3, FiSave, FiLoader } from 'react-icons/fi';
import { HiSparkles } from 'react-icons/hi2';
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
import useGemini from '../../hooks/useGemini';

const PLATFORMS = [
  { id: 'youtube', label: 'YouTube Script', icon: FaYoutube, color: '#ff0000' },
  { id: 'linkedin', label: 'LinkedIn Post', icon: FaLinkedin, color: '#0a66c2' },
  { id: 'twitter', label: 'Twitter Thread', icon: FaXTwitter, color: '#000000' },
  { id: 'instagram', label: 'Instagram Reel', icon: FaInstagram, color: '#e1306c' },
  { id: 'newsletter', label: 'Newsletter Email', icon: FaEnvelope, color: '#ff9900' },
  { id: 'tiktok', label: 'TikTok Script', icon: FaTiktok, color: '#ff0050' },
  { id: 'reddit', label: 'Reddit Post', icon: FaReddit, color: '#ff4500' },
  { id: 'medium', label: 'Medium Blog', icon: FaMedium, color: '#02b875' },
  { id: 'threads', label: 'Threads Post', icon: FaThreads, color: '#000000' },
  { id: 'slack', label: 'Slack Update', icon: FaSlack, color: '#4a154b' },
];

const TONES = [
  { id: 'storyteller', label: 'Narrative Storyteller', desc: 'Engaging, story-first, emotional hook.' },
  { id: 'vlog', label: 'High Energy Vlog', desc: 'Fast-paced, punchy, call-to-action heavy.' },
  { id: 'builder', label: 'Developer / Builder', desc: 'Technical, details-first, authentic, calm.' },
  { id: 'deepdive', label: 'Educational Deep-Dive', desc: 'Explainer style, structured points, facts.' },
];

const MODELS = [
  { id: 'gemini-2.5-flash-lite', label: 'Gemini 2.5 Flash Lite (Recommended)' },
  { id: 'gemini-2.0-flash-lite-preview-02-05', label: 'Gemini 2.0 Flash Lite' },
  { id: 'gemini-2.5-flash', label: 'Gemini 2.5 Flash (SaaS Workhorse)' },
];

export default function GeneratorWorkspace({
  onSaveAsset,
  deductCredits,
  addNotification,
  brandProfile = {},
  promptTemplates: _promptTemplates = []
}) {
  const [inputText, setInputText] = useState('');
  const [selectedPlatforms, setSelectedPlatforms] = useState(['youtube']);
  const [selectedTone, setSelectedTone] = useState('storyteller');
  const [selectedModel, setSelectedModel] = useState('gemini-2.5-flash-lite');
  const [temperature, setTemperature] = useState(0.7);
  const [showMorePlatforms, setShowMorePlatforms] = useState(false);

  // AI state
  const { generate, loading, error } = useGemini();
  const [_rawOutput, setRawOutput] = useState('');
  const [parsedOutputs, setParsedOutputs] = useState({});
  const [activeOutputTab, setActiveOutputTab] = useState('');

  // Editing state
  const [editingContent, setEditingContent] = useState('');
  const [isEditing, setIsEditing] = useState(false);
  const [savedRevisionCount, setSavedRevisionCount] = useState(0);

  // Sync edit content when active tab change or generator returns output
  useEffect(() => {
    if (activeOutputTab && parsedOutputs[activeOutputTab]) {
      setEditingContent(parsedOutputs[activeOutputTab]);
      setIsEditing(false);
    }
  }, [activeOutputTab, parsedOutputs]);

  const handlePlatformToggle = (id) => {
    if (selectedPlatforms.includes(id)) {
      if (selectedPlatforms.length > 1) {
        setSelectedPlatforms(selectedPlatforms.filter(p => p !== id));
      }
    } else {
      setSelectedPlatforms([...selectedPlatforms, id]);
    }
  };

  const handleGenerate = async () => {
    if (!inputText.trim()) {
      addNotification('Please enter some source content to repurpose.', 'error');
      return;
    }

    const platformLabels = selectedPlatforms.map(p => PLATFORMS.find(pl => pl.id === p)?.label).join(', ');
    const toneObj = TONES.find(t => t.id === selectedTone);

    // Build system instructions with brand guidelines
    let systemPrompt = `You are a professional social media content engineer. Your job is to rip and repurpose source content into highly engaging, platform-specific outputs.
    
We are generating content for the following platforms: ${platformLabels}.
The desired writing tone is: ${toneObj.label} (${toneObj.desc}).`;

    if (brandProfile.name) {
      systemPrompt += `\n\nFollow these Brand Guidelines:
- Brand Name: ${brandProfile.name}
- Brand Voice/Vibe: ${brandProfile.voice}
- Preferred Tone: ${brandProfile.tone}
- Audience Profile: ${brandProfile.audience}
- Vocabulary rules: Avoid [${brandProfile.wordsToAvoid || ''}], Prefer [${brandProfile.wordsToPrefer || ''}].`;
    }

    systemPrompt += `\n\nCRITICAL FORMATTING REQUIREMENT:
You must output the result for EACH selected platform separated by a tag in the exact format: [Platform: platform_id] followed by the content. 
Example:
[Platform: youtube]
Your YouTube script goes here...
[Platform: linkedin]
Your LinkedIn post goes here...

Do not wrap the platform tags in markdown titles. Use exactly lowercase platform IDs: ${selectedPlatforms.join(', ')}.`;

    const userPrompt = `Here is the source content to repurpose:
---
${inputText}
---
Please generate the structured repurposed scripts now.`;

    try {
      const responseText = await generate(userPrompt, systemPrompt, {
        model: selectedModel,
        temperature: temperature
      });

      // Parse the response
      const parsed = parseGeminiOutput(responseText);

      // Save results
      setRawOutput(responseText);
      setParsedOutputs(parsed);

      // Select first generated platform tab
      const firstGenPlatform = Object.keys(parsed)[0] || selectedPlatforms[0];
      setActiveOutputTab(firstGenPlatform);

      // Deduct mock credits
      const cost = selectedPlatforms.length * 10;
      deductCredits(cost);
      addNotification(`Successfully repurposed content into ${selectedPlatforms.length} platform(s)! Used ${cost} credits.`, 'info');

    } catch (err) {
      addNotification(err.message || 'AI Generation failed. Check key config.', 'error');
    }
  };

  const parseGeminiOutput = (text) => {
    const sections = {};
    const parts = text.split(/\[Platform:\s*([^\]]+)\]/i);

    // Split yields ["before first tag", "platformId", "content", "platformId2", "content2"]
    for (let i = 1; i < parts.length; i += 2) {
      const platformId = parts[i].trim().toLowerCase();
      const content = parts[i + 1] ? parts[i + 1].trim() : '';
      sections[platformId] = content;
    }

    // Fallback if formatting was ignored
    if (Object.keys(sections).length === 0) {
      selectedPlatforms.forEach(p => {
        sections[p] = text;
      });
    }

    return sections;
  };

  const handleSaveDraft = () => {
    if (!activeOutputTab || !editingContent) return;

    const asset = {
      id: `asset-${Date.now()}`,
      title: inputText.slice(0, 40) + '...',
      source: inputText,
      platform: activeOutputTab,
      content: editingContent,
      tone: selectedTone,
      model: selectedModel,
      timestamp: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      }),
      version: savedRevisionCount + 1
    };

    onSaveAsset(asset);
    setSavedRevisionCount(prev => prev + 1);
    setIsEditing(false);
    addNotification(`Asset saved successfully as Draft v${savedRevisionCount + 1}!`, 'info');
  };

  return (
    <div className="db-workspace-generator">
      <div className="generator-layout">

        {/* Left Control & Input Column */}
        <div className="generator-left">
          <div className="db-card-panel">
            <h2 className="workspace-title">Rip & Repurpose</h2>
            <p className="workspace-subtitle">Transform long-form text, blogs, or drafts into target channel formats instantly.</p>

            {/* Input Form */}
            <div className="form-group">
              <label className="form-label">Source Content / Transcript</label>
              <textarea
                className="source-input-textarea"
                placeholder="Paste your script, article, raw transcripts, or ideas here..."
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
              />
            </div>

            {/* Target Channels */}
            <div className="form-group">
              <label className="form-label">Target Channels</label>
              <div className="platform-selector-grid">
                {PLATFORMS.slice(0, 5).map((p) => {
                  const Icon = p.icon;
                  const isChecked = selectedPlatforms.includes(p.id);
                  return (
                    <button
                      key={p.id}
                      className={`platform-pill ${isChecked ? 'platform-pill--active' : ''}`}
                      onClick={() => handlePlatformToggle(p.id)}
                    >
                      <Icon style={{ color: isChecked ? p.color : 'inherit' }} />
                      <span>{p.label}</span>
                    </button>
                  );
                })}
                
                <button
                  className={`platform-pill ${showMorePlatforms ? 'platform-pill--active' : ''}`}
                  onClick={() => setShowMorePlatforms(!showMorePlatforms)}
                  style={{ borderStyle: 'dashed', backgroundColor: 'var(--color-bg-alt)' }}
                >
                  <span>{showMorePlatforms ? 'Show Less' : '+ More Channels'}</span>
                </button>
              </div>

              {showMorePlatforms && (
                <div className="platform-selector-grid" style={{ marginTop: '8px', borderTop: '1px dashed var(--color-border-light)', paddingTop: '8px' }}>
                  {PLATFORMS.slice(5).map((p) => {
                    const Icon = p.icon;
                    const isChecked = selectedPlatforms.includes(p.id);
                    return (
                      <button
                        key={p.id}
                        className={`platform-pill ${isChecked ? 'platform-pill--active' : ''}`}
                        onClick={() => handlePlatformToggle(p.id)}
                      >
                        <Icon style={{ color: isChecked ? p.color : 'inherit' }} />
                        <span>{p.label}</span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* AI Configurations */}
            <div className="config-grid">
              <div className="form-group">
                <label className="form-label">Writing Tone</label>
                <select
                  className="db-select"
                  value={selectedTone}
                  onChange={(e) => setSelectedTone(e.target.value)}
                >
                  {TONES.map(t => (
                    <option key={t.id} value={t.id}>{t.label}</option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">AI Model</label>
                <select
                  className="db-select"
                  value={selectedModel}
                  onChange={(e) => setSelectedModel(e.target.value)}
                >
                  {MODELS.map(m => (
                    <option key={m.id} value={m.id}>{m.label}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Slider Control */}
            <div className="form-group">
              <div className="slider-header">
                <label className="form-label">Creativity Temperature</label>
                <span className="slider-value">{temperature}</span>
              </div>
              <input
                type="range"
                min="0.1"
                max="1.2"
                step="0.1"
                value={temperature}
                onChange={(e) => setTemperature(parseFloat(e.target.value))}
                className="db-range-slider"
              />
            </div>

            {/* Generate Trigger Button */}
            <button
              className={`db-primary-btn ${loading ? 'db-primary-btn--loading' : ''}`}
              onClick={handleGenerate}
              disabled={loading}
            >
              {loading ? (
                <>
                  <FiLoader className="icon-spin" />
                  <span>Processing AI Request...</span>
                </>
              ) : (
                <>
                  <HiSparkles />
                  <span>Repurpose Content</span>
                  <span className="btn-credits-cost">({selectedPlatforms.length * 10} Credits)</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Right Output & Editor Column */}
        <div className="generator-right">
          <div className="db-card-panel output-panel">

            {/* Header Tabs */}
            <div className="output-panel__header">
              <div className="output-tabs">
                {selectedPlatforms.map(pId => {
                  const plat = PLATFORMS.find(pl => pl.id === pId);
                  if (!plat) return null;
                  const Icon = plat.icon;
                  const isAvailable = !!parsedOutputs[pId];
                  const isActive = activeOutputTab === pId;

                  return (
                    <button
                      key={pId}
                      className={`output-tab ${isActive ? 'output-tab--active' : ''} ${!isAvailable ? 'output-tab--disabled' : ''}`}
                      disabled={!isAvailable}
                      onClick={() => setActiveOutputTab(pId)}
                    >
                      <Icon style={{ color: isActive ? plat.color : 'inherit' }} />
                      <span>{plat.label}</span>
                    </button>
                  );
                })}
              </div>

              {activeOutputTab && parsedOutputs[activeOutputTab] && (
                <div className="output-actions">
                  <button
                    className={`edit-toggle-btn ${isEditing ? 'active' : ''}`}
                    onClick={() => setIsEditing(!isEditing)}
                  >
                    <FiEdit3 />
                    <span>{isEditing ? 'Preview' : 'Edit Script'}</span>
                  </button>
                  <button className="save-draft-btn" onClick={handleSaveDraft}>
                    <FiSave />
                    <span>Save Draft</span>
                  </button>
                </div>
              )}
            </div>

            {/* Body content / Rich Editor */}
            <div className="output-panel__body">
              <AnimatePresence mode="wait">
                {loading ? (
                  <motion.div
                    key="loading"
                    className="output-state-container loading-state"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <div className="loading-spinner-glow">
                      <FiLoader className="icon-spin large" />
                    </div>
                    <h4>Brewing social media content...</h4>
                    <p>Gemini is adapting your core ideas, writing hooks, and crafting native platform structure.</p>
                  </motion.div>
                ) : error ? (
                  <motion.div
                    key="error"
                    className="output-state-container error-state"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                  >
                    <div className="error-icon-box">!</div>
                    <h4>AI Engine Error</h4>
                    <p className="error-msg">{error}</p>
                    <span className="error-tip">Please check your `.env` API Key configuration and network connections.</span>
                  </motion.div>
                ) : activeOutputTab && parsedOutputs[activeOutputTab] ? (
                  <motion.div
                    key={activeOutputTab}
                    className="output-content-wrapper"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    {isEditing ? (
                      <textarea
                        className="editor-textarea"
                        value={editingContent}
                        onChange={(e) => setEditingContent(e.target.value)}
                      />
                    ) : (
                      <div
                        className="rendered-markdown"
                        dangerouslySetInnerHTML={{ __html: marked.parse(editingContent || '') }}
                      />
                    )}
                  </motion.div>
                ) : (
                  <motion.div
                    key="empty"
                    className="output-state-container empty-state"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                  >
                    <div className="empty-sparkle-box">
                      <HiSparkles />
                    </div>
                    <h4>AI Output Terminal</h4>
                    <p>Enter transcript details on the left, choose channels, and click "Repurpose Content". Your platform-optimized scripts will stream here.</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Version Counter / Footer */}
            {activeOutputTab && parsedOutputs[activeOutputTab] && (
              <div className="output-panel__footer">
                <span className="version-indicator">Version {savedRevisionCount + 1} (Draft)</span>
                <span className="engine-badge">{selectedModel}</span>
              </div>
            )}

          </div>
        </div>

      </div>
    </div>
  );
}
