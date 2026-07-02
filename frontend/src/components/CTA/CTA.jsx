import { motion } from 'framer-motion';
import { HiArrowRight } from 'react-icons/hi2';
import SplitText from '../SplitText/SplitText';
import { fadeUp } from '../../animations/variants';
import './CTA.css';

export default function CTA() {
  return (
    <section className="cta" id="cta">
      <div className="cta__decor cta__decor--1" />
      <div className="cta__decor cta__decor--2" />
      
      <div className="cta__inner">
        <motion.span
          className="cta__label"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          Start Today
        </motion.span>

        <h2 className="cta__heading">
          <SplitText delay={0.1}>
            Ready to rip it?
          </SplitText>
        </h2>

        <motion.p
          className="cta__desc"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          custom={3}
        >
          Join thousands of creators who stopped wasting time on content reformatting. 
          Start with 5 free credits — no credit card required.
        </motion.p>

        <motion.div
          className="cta__actions"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          custom={5}
        >
          <a href="#" className="cta__btn-primary" id="cta-primary">
            <span>Get Started Free</span>
            <HiArrowRight size={16} />
          </a>
          <a href="#pricing" className="cta__btn-secondary" id="cta-secondary">
            View pricing
          </a>
        </motion.div>

        <motion.p
          className="cta__note"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          custom={7}
        >
          5 free credits on signup · No credit card · Cancel anytime
        </motion.p>
      </div>
    </section>
  );
}
