import { useState } from 'react';
import { motion } from 'framer-motion';
import { HiArrowRight } from 'react-icons/hi2';
import { fadeUp } from '../../animations/variants';
import './FAQ.css';

const faqs = [
  {
    question: 'How does the credit system work?',
    answer: 'Each content generation costs 1 credit, regardless of how many platform outputs you select. Free users get 5 credits on signup. Pro users get 100 credits per month. You can also buy credit packs one-time without a subscription.',
  },
  {
    question: 'What AI model powers RipPost?',
    answer: 'RipPost uses OpenAI\'s GPT-4o Mini — it\'s 10x cheaper than GPT-4 while delivering excellent results for content rewriting. Each generation costs roughly ₹0.01 in AI expenses.',
  },
  {
    question: 'Can I edit the generated content?',
    answer: 'Absolutely. Every output card has inline editing built in. You can tweak wording, adjust tone, and perfect every sentence before copying or publishing.',
  },
  {
    question: 'What content types can I input?',
    answer: 'Blog posts, YouTube transcripts, newsletters, articles, or any text up to 5,000 words. You can also label the content type so the AI understands the context better.',
  },
  {
    question: 'Is my content data safe?',
    answer: 'Your content is processed through OpenAI\'s API and stored in our secure MongoDB database. We never share, sell, or use your content for training purposes.',
  },
  {
    question: 'Why is RipPost better than Jasper or Repurpose.io?',
    answer: 'Three reasons: price (₹499 vs $49/month), simplicity (paste, pick, generate — that\'s it), and India-first design (INR pricing, UPI payments, platforms Indian creators use).',
  },
  {
    question: 'Can I cancel anytime?',
    answer: 'Yes, you can cancel your Pro subscription at any time. Your access continues until the end of your billing period. Credit packs never expire.',
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="faq" id="faq">
      <div className="faq__inner">
        <motion.div
          className="faq__left"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
        >
          <motion.span className="faq__label" variants={fadeUp}>FAQ</motion.span>
          <motion.h2 className="faq__heading" variants={fadeUp} custom={1}>
            Questions?<br />We've got answers
          </motion.h2>
          <motion.p className="faq__desc" variants={fadeUp} custom={2}>
            Everything you need to know about RipPost. Can't find what you're looking for?
          </motion.p>
          <motion.a href="mailto:hello@rippost.in" className="faq__contact-link" variants={fadeUp} custom={3}>
            Get in touch <HiArrowRight size={14} />
          </motion.a>
        </motion.div>

        <motion.div
          className="faq__list"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
        >
          {faqs.map((faq, i) => (
            <motion.div
              className={`faq__item ${openIndex === i ? 'faq__item--open' : ''}`}
              key={i}
              variants={fadeUp}
              custom={i}
            >
              <button
                className="faq__question"
                onClick={() => setOpenIndex(openIndex === i ? -1 : i)}
                aria-expanded={openIndex === i}
                id={`faq-${i}`}
              >
                <span>{faq.question}</span>
                <span className="faq__question-icon">+</span>
              </button>
              <div className="faq__answer">
                <p className="faq__answer-text">{faq.answer}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
