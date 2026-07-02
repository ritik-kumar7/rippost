import { motion } from 'framer-motion';
import { HiCheck } from 'react-icons/hi2';
import { fadeUp, staggerContainer } from '../../animations/variants';
import './Pricing.css';

const plans = [
  {
    name: 'Free',
    desc: 'Try it risk-free. No credit card required.',
    price: '0',
    period: 'forever',
    features: [
      '5 credits on signup',
      'All 5 output formats',
      'Tone selection',
      'Copy to clipboard',
      'Basic history',
    ],
    btnText: 'Start Free',
    btnStyle: 'light',
  },
  {
    name: 'Pro',
    desc: 'For serious creators who publish weekly.',
    price: '499',
    period: '/month',
    featured: true,
    badge: 'Most Popular',
    features: [
      '100 credits per month',
      'All 5 output formats',
      'Full tone customization',
      'Saved history forever',
      'Priority generation',
      'Inline editing',
    ],
    btnText: 'Go Pro',
    btnStyle: 'warm',
  },
  {
    name: 'Team',
    desc: 'For agencies and teams managing brands.',
    price: '1,499',
    period: '/month',
    features: [
      '300 credits combined',
      '3 team seats',
      'All Pro features',
      'Shared workspace',
      'Brand voice presets',
      'Priority support',
    ],
    btnText: 'Contact Us',
    btnStyle: 'dark',
  },
];

const creditPacks = [
  { credits: '20 credits', price: '₹99' },
  { credits: '60 credits', price: '₹249' },
  { credits: '150 credits', price: '₹499' },
];

export default function Pricing() {
  return (
    <section className="pricing" id="pricing">
      <div className="pricing__inner">
        <motion.div
          className="pricing__header"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
        >
          <motion.span className="pricing__label" variants={fadeUp}>Pricing</motion.span>
          <motion.h2 className="pricing__heading" variants={fadeUp} custom={1}>
            Simple, transparent pricing
          </motion.h2>
          <motion.p className="pricing__subheading" variants={fadeUp} custom={2}>
            Start free. Upgrade when you're ready. All prices in INR. No hidden fees.
          </motion.p>
        </motion.div>

        <motion.div
          className="pricing__grid"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
        >
          {plans.map((plan, i) => (
            <motion.div
              className={`pricing__card ${plan.featured ? 'pricing__card--featured' : ''}`}
              key={i}
              variants={fadeUp}
              custom={i}
            >
              {plan.badge && <div className="pricing__card-badge">{plan.badge}</div>}
              <h3 className="pricing__card-name">{plan.name}</h3>
              <p className="pricing__card-desc">{plan.desc}</p>
              <div className="pricing__card-price">
                <span className="pricing__card-currency">₹</span>
                <span className="pricing__card-amount">{plan.price}</span>
              </div>
              <span className="pricing__card-period">{plan.period}</span>
              <div className="pricing__card-features">
                {plan.features.map((feature, fi) => (
                  <div className="pricing__card-feature" key={fi}>
                    <span className="pricing__card-feature-check">
                      <HiCheck size={10} />
                    </span>
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
              <a href="#cta" className={`pricing__card-btn pricing__card-btn--${plan.btnStyle}`}>
                {plan.btnText}
              </a>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          className="pricing__credits"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <motion.h3 className="pricing__credits-title" variants={fadeUp}>
            Or buy credit packs
          </motion.h3>
          <motion.p className="pricing__credits-desc" variants={fadeUp} custom={1}>
            One-time purchase, no subscription required.
          </motion.p>
          <motion.div className="pricing__credits-grid" variants={fadeUp} custom={2}>
            {creditPacks.map((pack, i) => (
              <div className="pricing__credit-pack" key={i}>
                <span className="pricing__credit-pack-amount">{pack.price}</span>
                <span className="pricing__credit-pack-credits">{pack.credits}</span>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
