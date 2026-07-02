import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { FaXTwitter, FaLinkedin, FaInstagram, FaYoutube, FaEnvelope } from 'react-icons/fa6';
import SplitText from '../SplitText/SplitText';
import './Services.css';

export default function Services() {
  const containerRef = useRef(null);

  // Track the scroll progress of the services section relative to the viewport
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start']
  });

  // Unique parallax speeds and offsets for each block to create a floating stream effect
  const yTwitter = useTransform(scrollYProgress, [0, 1], [0, -120]);
  const yLinkedIn = useTransform(scrollYProgress, [0, 1], [50, -180]);
  const yEmail = useTransform(scrollYProgress, [0, 1], [-20, -100]);
  const yInstagram = useTransform(scrollYProgress, [0, 1], [80, -220]);
  const yYouTube = useTransform(scrollYProgress, [0, 1], [-50, -80]);
  return (
    <section className="services" id="features" ref={containerRef}>
      <div className="services__inner">
        {/* Intro Typographic Statement */}
        <div className="services__intro">
          <motion.span 
            className="services__label"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          >
            02 / Platform Voices
          </motion.span>
          <h2 className="services__heading" style={{ display: 'flex', flexDirection: 'column' }}>
            <span style={{ display: 'block', overflow: 'hidden' }}>
              <SplitText delay={0.1}>One core idea.</SplitText>
            </span>
            <span style={{ display: 'block', overflow: 'hidden' }}>
              <SplitText delay={0.4}>Many native voices.</SplitText>
            </span>
          </h2>
        </div>

        {/* Asymmetric Typography Stream with Scroll Parallax */}
        <div className="services__stream">
          {/* Format 1: Twitter (Short form) */}
          <motion.div 
            className="stream-block stream-block--twitter"
            style={{ y: yTwitter }}
          >
            <div className="stream-block__header">
              <span className="stream-block__platform-icon"><FaXTwitter size={48} /></span>
              <span className="stream-block__platform">Twitter / X</span>
            </div>
            <p className="stream-block__text">
              We condense for immediate impact. Short, sharp sentences designed for speed, scrolling feeds, and instant engagement.
            </p>
          </motion.div>

          {/* Format 2: LinkedIn (Professional) */}
          <motion.div 
            className="stream-block stream-block--linkedin"
            style={{ y: yLinkedIn }}
          >
            <div className="stream-block__header">
              <span className="stream-block__platform-icon"><FaLinkedin size={48} /></span>
              <span className="stream-block__platform">LinkedIn</span>
            </div>
            <p className="stream-block__text">
              We format for professional discourse. High-density insights, structured line breaks, and conversational endings that spark debate.
            </p>
          </motion.div>

          {/* Format 3: Email (Narrative) */}
          <motion.div 
            className="stream-block stream-block--email"
            style={{ y: yEmail }}
          >
            <div className="stream-block__header">
              <span className="stream-block__platform-icon"><FaEnvelope size={48} /></span>
              <span className="stream-block__platform">Newsletter</span>
            </div>
            <p className="stream-block__text">
              We expand into pure narrative. Unhurried arguments, custom greetings, and continuous reading flow suited for the inbox.
            </p>
          </motion.div>

          {/* Format 4: Instagram (Visual Caption) */}
          <motion.div 
            className="stream-block stream-block--instagram"
            style={{ y: yInstagram }}
          >
            <div className="stream-block__header">
              <span className="stream-block__platform-icon"><FaInstagram size={48} /></span>
              <span className="stream-block__platform">Instagram</span>
            </div>
            <p className="stream-block__text">
              We capture secondary context. Understated narrative copy that supports your visuals, leading with scroll-stopping lead sentences.
            </p>
          </motion.div>

          {/* Format 5: YouTube (Spoken Word) */}
          <motion.div 
            className="stream-block stream-block--youtube"
            style={{ y: yYouTube }}
          >
            <div className="stream-block__header">
              <span className="stream-block__platform-icon"><FaYoutube size={48} /></span>
              <span className="stream-block__platform">YouTube Script</span>
            </div>
            <p className="stream-block__text">
              We transcribe for the human voice. Dynamic hooks, physical speaker cues, and rhythmic transitions written to be spoken aloud.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
