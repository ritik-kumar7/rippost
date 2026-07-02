import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaYoutube, FaXTwitter, FaLinkedin, FaInstagram, FaEnvelope } from 'react-icons/fa6';
import { HiCheck, HiArrowPath, HiSparkles, HiArrowUpTray, HiChevronDown } from 'react-icons/hi2';
import './InteractiveEditor.css';
import { demoSamples } from './demoData';

export default function InteractiveEditor() {
  const [inputText, setInputText] = useState("");
  const [isTypingComplete, setIsTypingComplete] = useState(false);
  const [toneText, setToneText] = useState("Select Tone...");
  const [platformsText, setPlatformsText] = useState("Select Channels +");
  const [isGenerating, setIsGenerating] = useState(false);
  const [isGenerated, setIsGenerated] = useState(false);
  const [generatedScript, setGeneratedScript] = useState("");

  // Custom dropdown overlays
  const [isToneDropdownOpen, setIsToneDropdownOpen] = useState(false);
  const [isPlatformDropdownOpen, setIsPlatformDropdownOpen] = useState(false);
  const [highlightedToneIndex, setHighlightedToneIndex] = useState(-1);
  const [checkedPlatforms, setCheckedPlatforms] = useState({
    youtube: false,
    linkedin: false,
    twitter: false,
    instagram: false,
    email: false,
  });

  // Simulated mouse/active visual triggers
  const [isToneGlowing, setIsToneGlowing] = useState(false);
  const [isPlatformGlowing, setIsPlatformGlowing] = useState(false);
  const [isGeneratePressed, setIsGeneratePressed] = useState(false);

  const [activeSampleOutput, setActiveSampleOutput] = useState("");

  const scriptContainerRef = useRef(null);

  const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

  // Auto-scroll handler for output console script streaming
  useEffect(() => {
    if (scriptContainerRef.current) {
      scriptContainerRef.current.scrollTop = scriptContainerRef.current.scrollHeight;
    }
  }, [generatedScript]);

  useEffect(() => {
    let active = true;

    const runTimelineLoop = async () => {
      let sampleIndex = 0;

      while (active) {
        const sample = demoSamples[sampleIndex];

        // Step 1: Initialize / Reset states for this scenario
        setInputText("");
        setIsTypingComplete(false);
        setToneText("Select Tone...");
        setPlatformsText("Select Channels +");
        setIsGenerating(false);
        setIsGenerated(false);
        setGeneratedScript("");
        setActiveSampleOutput(sample.output);
        setIsToneGlowing(false);
        setIsPlatformGlowing(false);
        setIsGeneratePressed(false);
        setIsToneDropdownOpen(false);
        setIsPlatformDropdownOpen(false);
        setHighlightedToneIndex(-1);
        setCheckedPlatforms({
          youtube: false,
          linkedin: false,
          twitter: false,
          instagram: false,
          email: false,
          reddit: false,
          tiktok: false,
          threads: false,
        });

        await delay(1500);
        if (!active) break;

        // Step 2: Fast Typewriter Input
        let typedText = "";
        for (let i = 0; i < sample.input.length; i++) {
          typedText += sample.input.charAt(i);
          setInputText(typedText);
          await delay(6); // extremely fast character typing
          if (!active) break;
        }
        setIsTypingComplete(true);
        await delay(800);
        if (!active) break;

        // Step 3: Animate Tone Dropdown Opening & Selection
        setIsToneGlowing(true);
        await delay(300);
        setIsToneDropdownOpen(true);
        await delay(500);

        const targetToneIndex =
          sample.selectedTone === "Narrative Storyteller" ? 0 :
            sample.selectedTone === "High Energy Vlog" ? 1 :
              sample.selectedTone === "Developer / Builder" ? 2 : 3;

        for (let k = 0; k <= targetToneIndex; k++) {
          setHighlightedToneIndex(k);
          await delay(250);
          if (!active) break;
        }
        await delay(450);

        setToneText(sample.selectedTone);
        setIsToneDropdownOpen(false);
        setIsToneGlowing(false);
        await delay(600);
        if (!active) break;

        // Step 4: Animate Platform Dropdown Opening & Checkboxes Selection
        setIsPlatformGlowing(true);
        await delay(300);
        setIsPlatformDropdownOpen(true);
        await delay(500);

        if (sample.id === 1) { // YouTube, LinkedIn, Twitter +
          setCheckedPlatforms(prev => ({ ...prev, youtube: true }));
          await delay(350);
          setCheckedPlatforms(prev => ({ ...prev, youtube: true, linkedin: true }));
          await delay(350);
          setCheckedPlatforms(prev => ({ ...prev, youtube: true, linkedin: true, twitter: true }));
          await delay(350);
        } else if (sample.id === 2) { // YouTube, Instagram, TikTok +
          setCheckedPlatforms(prev => ({ ...prev, youtube: true }));
          await delay(350);
          setCheckedPlatforms(prev => ({ ...prev, youtube: true, instagram: true }));
          await delay(350);
          setCheckedPlatforms(prev => ({ ...prev, youtube: true, instagram: true, tiktok: true }));
          await delay(350);
        } else { // YouTube, Email, Reddit, Threads +
          setCheckedPlatforms(prev => ({ ...prev, youtube: true }));
          await delay(350);
          setCheckedPlatforms(prev => ({ ...prev, youtube: true, email: true }));
          await delay(350);
          setCheckedPlatforms(prev => ({ ...prev, youtube: true, email: true, reddit: true }));
          await delay(350);
          setCheckedPlatforms(prev => ({ ...prev, youtube: true, email: true, reddit: true, threads: true }));
          await delay(350);
        }

        setPlatformsText(sample.platformsText);
        setIsPlatformDropdownOpen(false);
        setIsPlatformGlowing(false);
        await delay(600);
        if (!active) break;

        // Step 5: Press Generate Button Click Action
        setIsGeneratePressed(true);
        await delay(250);
        setIsGeneratePressed(false);

        // Step 6: Trigger Ripping / AI Generator
        setIsGenerating(true);
        await delay(1800);
        setIsGenerating(false);
        setIsGenerated(true);
        setGeneratedScript(sample.output); // load entire result instantly for smooth fade entrance
        if (!active) break;

        // Step 7: Hold visual state so user can read the complete result
        await delay(14000);
        if (!active) break;

        // Next Scenario
        sampleIndex = (sampleIndex + 1) % demoSamples.length;
      }
    };

    runTimelineLoop();

    return () => {
      active = false;
    };
  }, []);

  return (
    <section className="demo-editor" id="sandbox">
      <div className="demo-editor__inner">

        {/* Intro */}
        <div className="demo-editor__intro">
          <span className="demo-editor__label">03 / LIVE PLAYGROUND</span>
          <h2 className="demo-editor__heading">
            See the magic <br />
            in real time.
          </h2>
          <p className="demo-editor__sub">
            Watch how RipPost splits, rewrites, and styles standard input copy into a highly engaging, platform-native creator format.
          </p>
        </div>

        {/* Live Simulator Card */}
        <div className="demo-card">
          {/* AI Controls Header (3-Column Dropdown/Mock Input Controls) */}
          <div className="demo-card__controls">

            {/* 1. Tone Dropdown Selection */}
            <div className="control-item">
              <span className="control-item__label">AI SCRIPT TONE</span>
              <div className={`select-wrapper select-wrapper--mock ${isToneGlowing ? 'glowing' : ''}`}>
                <div className="control-select">
                  {toneText}
                </div>
                <HiChevronDown className="select-arrow" />

                {/* Options List Overlay Overlay */}
                {isToneDropdownOpen && (
                  <div className="control-dropdown-menu">
                    <div className={`control-dropdown-option ${highlightedToneIndex === 0 ? 'highlighted' : ''}`}>Narrative Storyteller</div>
                    <div className={`control-dropdown-option ${highlightedToneIndex === 1 ? 'highlighted' : ''}`}>High Energy Vlog</div>
                    <div className={`control-dropdown-option ${highlightedToneIndex === 2 ? 'highlighted' : ''}`}>Developer / Builder</div>
                    <div className={`control-dropdown-option ${highlightedToneIndex === 3 ? 'highlighted' : ''}`}>Educational Deep-Dive</div>
                  </div>
                )}
              </div>
            </div>

            {/* 2. Platform Dropdown Selection (Multi-select check boxes) */}
            <div className="control-item">
              <span className="control-item__label">TARGET CHANNELS</span>
              <div className={`select-wrapper select-wrapper--mock ${isPlatformGlowing ? 'glowing' : ''}`}>
                <div className="control-select">
                  {platformsText}
                </div>
                <HiChevronDown className="select-arrow" />

                {/* Platform checkboxes list */}
                {isPlatformDropdownOpen && (
                  <div className="control-dropdown-menu">
                    <div className="control-dropdown-option platform-option">
                      <input type="checkbox" checked={checkedPlatforms.youtube} readOnly className="platform-checkbox" />
                      <span>YouTube Script (+)</span>
                    </div>
                    <div className="control-dropdown-option platform-option">
                      <input type="checkbox" checked={checkedPlatforms.linkedin} readOnly className="platform-checkbox" />
                      <span>LinkedIn Post (+)</span>
                    </div>
                    <div className="control-dropdown-option platform-option">
                      <input type="checkbox" checked={checkedPlatforms.twitter} readOnly className="platform-checkbox" />
                      <span>Twitter (X) Thread (+)</span>
                    </div>
                    <div className="control-dropdown-option platform-option">
                      <input type="checkbox" checked={checkedPlatforms.instagram} readOnly className="platform-checkbox" />
                      <span>Instagram Caption (+)</span>
                    </div>
                    <div className="control-dropdown-option platform-option">
                      <input type="checkbox" checked={checkedPlatforms.tiktok} readOnly className="platform-checkbox" />
                      <span>TikTok Script (+)</span>
                    </div>
                    <div className="control-dropdown-option platform-option">
                      <input type="checkbox" checked={checkedPlatforms.email} readOnly className="platform-checkbox" />
                      <span>Newsletter Email (+)</span>
                    </div>
                    <div className="control-dropdown-option platform-option">
                      <input type="checkbox" checked={checkedPlatforms.reddit} readOnly className="platform-checkbox" />
                      <span>Reddit Post (+)</span>
                    </div>
                    <div className="control-dropdown-option platform-option">
                      <input type="checkbox" checked={checkedPlatforms.threads} readOnly className="platform-checkbox" />
                      <span>Threads Post (+)</span>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* 3. Attachment source file */}
            <div className="control-item">
              <span className="control-item__label">ATTACH CONTENT SOURCE</span>
              <div className="upload-box">
                <HiArrowUpTray className="upload-box__icon" />
                <span>Upload Audio or Document</span>
              </div>
            </div>
          </div>

          {/* Text Area Input */}
          <div className="demo-card__body">
            <div className="demo-card__textarea">
              {inputText}
              {!isTypingComplete && <span className="demo-card__cursor">|</span>}
            </div>
          </div>

          {/* Toolbar & Actions */}
          <div className="demo-card__footer">
            <div className="demo-card__status-mock">
              <span className="status-dot"></span>
              <span>Draft autosaved</span>
            </div>

            {/* Action Trigger */}
            <div className="demo-card__actions">
              {isGenerated && (
                <button className="demo-btn demo-btn--secondary" style={{ pointerEvents: 'none' }}>
                  <HiArrowPath /> <span>Reset</span>
                </button>
              )}

              <button
                className={`demo-btn demo-btn--primary ${isGenerating ? 'loading' : ''} ${isGenerated ? 'success' : ''} ${isGeneratePressed ? 'active-pressed' : ''}`}
                disabled={!isTypingComplete && !isGenerating && !isGenerated}
                style={{ pointerEvents: 'none' }}
              >
                {isGenerating ? (
                  <>
                    <span className="spinner"></span>
                    <span>Ripping...</span>
                  </>
                ) : isGenerated ? (
                  <>
                    <HiCheck size={16} />
                    <span>Script Ripped!</span>
                  </>
                ) : (
                  <>
                    <HiSparkles size={14} />
                    <span>Rip & Format</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Pre-rendered Result Display Card */}
        <div className="output-display" style={{ position: 'relative' }}>
          <div className="output-display__header">
            <div className="output-display__title">
              <FaYoutube className="yt-icon-glow" />
              <span>Generated Result</span>
            </div>
          </div>

          <div className="output-display__body" ref={scriptContainerRef}>
            <AnimatePresence mode="wait">
              {isGenerating ? (
                <motion.div
                  key="loader"
                  className="output-display__loader"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                >
                  <span className="glowing-line"></span>
                  <p className="loader-text">Analyzing structure, writing transitions, adding visual cues...</p>
                </motion.div>
              ) : isGenerated ? (
                <motion.pre
                  key={generatedScript}
                  className="output-display__pre"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                >
                  {generatedScript}
                </motion.pre>
              ) : (
                <motion.div
                  key="placeholder"
                  className="output-display__placeholder"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <HiSparkles className="placeholder-icon" />
                  <p className="placeholder-text">Result Ready</p>
                  <span className="placeholder-sub">Choose script parameters and click "Rip & Format" to stream the generated result here.</span>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
}
