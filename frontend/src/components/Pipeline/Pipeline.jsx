import { motion } from 'framer-motion';
import { fadeUp } from '../../animations/variants';
import './Pipeline.css';

const methods = [
  {
    title: 'Video to Text Translation',
    desc: 'Long-form videos contain hours of raw, unscripted knowledge. Our engine transcribes the spoken format, extracts the core narrative thread, and translates it into structured text blocks that feel native to reading, not listening.'
  },
  {
    title: 'Tone Preservation',
    desc: 'Most automation tools generate generic marketing copy. We analyze your historical posts to match your personal cadence, specific vocabulary, and formatting preferences, ensuring your authentic voice remains intact.'
  },
  {
    title: 'Platform-Native Formatting',
    desc: 'A Twitter thread requires hooks and pacing. A LinkedIn essay needs professional spacing. A newsletter requires clean, scannable hierarchies. We format your ideas specifically for the mechanics of the target platform.'
  }
];

export default function Pipeline() {
  return (
    <section className="method" id="pipeline">
      <div className="method__inner">
        <div className="method__layout">
          
          {/* Left Column: Manifesto Statement */}
          <div className="method__manifesto">
            <span className="method__label">The Method</span>
            <h2 className="method__heading">
              Content shouldn’t be duplicated. It should be <em>translated</em>.
            </h2>
            <p className="method__subtext">
              We do not believe in robotic summaries. We take the authentic knowledge from one medium and rewrite it so it thrives in another.
            </p>
          </div>

          {/* Right Column: Clean Editorial Stack */}
          <div className="method__stack">
            {methods.map((item, idx) => (
              <motion.div
                key={idx}
                className="method__item"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-100px' }}
                variants={fadeUp}
              >
                <h3 className="method__item-title">{item.title}</h3>
                <p className="method__item-desc">{item.desc}</p>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
