import { motion } from 'framer-motion';
import { fadeUp, staggerContainer } from '../../animations/variants';
import './Timeline.css';

const roadmapPhases = [
  {
    phase: 'Phase 01',
    status: 'Active Now',
    title: 'YouTube to Thread Engine',
    desc: 'Transform raw video links into high-conversion Twitter threads and LinkedIn posts with one click.',
    details: [
      'Instant YouTube video auto-transcription',
      'Dynamic hook generators & key takeaways extractor',
      'Platform-native character limit validation'
    ]
  },
  {
    phase: 'Phase 02',
    status: 'Active Now',
    title: 'AI Tone Cloning',
    desc: 'Analyze your past content to clone your unique writing style, vocabulary, and formatting habits.',
    details: [
      'Personal database of successful posts',
      'Tone profiling (Professional, Casual, Punchy)',
      'Custom emoji & hashtag pattern controls'
    ]
  },
  {
    phase: 'Phase 03',
    status: 'In Development',
    title: 'Universal Cross-Poster',
    desc: 'Schedule and publish your generated posts across all social networks from a single dashboard.',
    details: [
      'Direct API publishing to LinkedIn & Twitter/X',
      'Visual workspace live content previews',
      'Consolidated multi-account workspace setup'
    ]
  },
  {
    phase: 'Phase 04',
    status: 'Coming Soon',
    title: 'Video Shorts Cutter',
    desc: 'Extract highlights from long-form landscape video and export auto-captioned vertical shorts.',
    details: [
      'Smart speaker tracking & face cropping',
      'Automated animated subtitle overlays',
      'Vibrant template designs for TikTok & Reels'
    ]
  },
  {
    phase: 'Phase 05',
    status: 'Coming Soon',
    title: 'Creator Analytics Dashboard',
    desc: 'Track reach, engagement, and conversion metrics across all your social channels side-by-side.',
    details: [
      'Cross-platform aggregated audience growth charts',
      'Individual post performance breakdown',
      'AI-powered recommendations for best posting times'
    ]
  },
  {
    phase: 'Phase 06',
    status: 'Planned',
    title: 'Brand Deals Matchmaker',
    desc: 'Sponsor match engine to connect creators directly with brands looking for targeted newsletter slots.',
    details: [
      'Automated sponsor copy injection tools',
      'Aggregated sponsorship metrics reporting',
      'Integrated checkout for brand invoice generation'
    ]
  }
];

export default function Timeline() {
  return (
    <section className="timeline" id="timeline">
      <div className="timeline__inner">
        <div className="timeline__header">
          <span className="timeline__label">Our Roadmap</span>
          <h2 className="timeline__heading">
            Building the ultimate <em>creator ecosystem</em>
          </h2>
        </div>

        {/* Editorial Typography Timeline */}
        <motion.div
          className="timeline__editorial"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          {/* Central minimalist axis line */}
          <div className="timeline__axis" />

          {roadmapPhases.map((item, idx) => {
            const isLeft = idx % 2 === 0;
            const statusClass = item.status.toLowerCase().replace(' ', '-');

            return (
              <motion.div
                key={item.phase}
                className={`timeline__block ${isLeft ? 'timeline__block--left' : 'timeline__block--right'}`}
                variants={fadeUp}
              >
                {/* Glowing Dot on the Central Axis */}
                <div className="timeline__node-dot" />

                {/* Typography Sheet (No rigid background boxes) */}
                <div className="timeline__content-sheet">
                  {/* Phase & Status Tags */}
                  <div className="timeline__sheet-meta">
                    <span className="timeline__sheet-phase">{item.phase}</span>
                    <span className={`timeline__sheet-status timeline__sheet-status--${statusClass}`}>
                      {item.status}
                    </span>
                  </div>

                  {/* Title & Description */}
                  <h3 className="timeline__sheet-title">{item.title}</h3>
                  <p className="timeline__sheet-desc">{item.desc}</p>

                  {/* Bullet Highlights */}
                  <ul className="timeline__sheet-features">
                    {item.details.map((detail, dIdx) => (
                      <li key={dIdx} className="timeline__feature-item">
                        <span className="timeline__feature-dot" />
                        <span className="timeline__feature-text">{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
