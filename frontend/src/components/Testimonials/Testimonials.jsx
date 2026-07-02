import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiArrowLeft, HiArrowRight } from 'react-icons/hi2';
import { fadeUp } from '../../animations/variants';
import './Testimonials.css';

const testimonials = [
  {
    quote: "RipPost saved me 15 hours a week. I used to spend an entire day reformatting my tech videos and articles for social media. Now it's done before my coffee gets cold.",
    name: 'Priya Sharma',
    role: 'YouTuber & Educator, 120K+ Subscribers',
    image: 'https://images.unsplash.com/photo-1607746882042-944635dfe10e?auto=format&fit=crop&w=150&h=150&q=80',
    visual: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=600&q=80',
  },
  {
    quote: "As a marketing lead handling 4 brand accounts, this tool is a game-changer. The tone adaptation is remarkably good — each post sounds native to LinkedIn, Twitter, and Threads.",
    name: 'Arjun Mehta',
    role: 'Digital Marketing Lead, GrowthPulse',
    image: 'https://images.unsplash.com/photo-1607990283143-e81e7a2c93ab?auto=format&fit=crop&w=150&h=150&q=80',
    visual: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=80',
  },
  {
    quote: "Finally, a tool priced for Indian creators. I was paying $49/month for Jasper and getting mediocre results. RipPost gives me platform-focused tone control at ₹499/month.",
    name: 'Kavitha Nair',
    role: 'Freelance Copywriter & Coach',
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=150&h=150&q=80',
    visual: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=600&q=80',
  },
  {
    quote: "Building a SaaS startup means wearing many hats. With RipPost, I just input our product updates and it schedules beautiful, engaging posts for all our social handles automatically.",
    name: 'Rajesh Kumar',
    role: 'Founder, DevFlow Systems',
    image: 'https://images.unsplash.com/photo-1507152832244-10d49c7dd8f9?auto=format&fit=crop&w=150&h=150&q=80',
    visual: 'https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=600&q=80',
  },
  {
    quote: "Repurposing my podcast audio clips into micro-blogs and threads used to be a chore. Now, RipPost generates complete content hooks and outlines in seconds.",
    name: 'Anjali Rao',
    role: 'Host, The Unfiltered Indian Podcast',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&h=150&q=80',
    visual: 'https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&w=600&q=80',
  },
  {
    quote: "We post daily deal updates and stories. Creating variations manually for LinkedIn vs Instagram was exhausting. RipPost handles the platform framing in a single click.",
    name: 'Vikram Sengupta',
    role: 'Founder, Threads & Trends',
    image: 'https://images.unsplash.com/photo-1624561172888-ac93c696e10c?auto=format&fit=crop&w=150&h=150&q=80',
    visual: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=600&q=80',
  },
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);

  const next = () => setCurrent((c) => (c + 1) % testimonials.length);
  const prev = () => setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length);

  const t = testimonials[current];

  return (
    <section className="testimonials" id="testimonials">
      <div className="testimonials__inner">
        <motion.div
          className="testimonials__header"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
        >
          <div className="testimonials__header-left">
            <motion.span className="testimonials__label" variants={fadeUp}>Testimonials</motion.span>
            <motion.h2 className="testimonials__heading" variants={fadeUp} custom={1}>
              Loved by creators
            </motion.h2>
          </div>
          <motion.div className="testimonials__controls" variants={fadeUp} custom={2}>
            <button className="testimonials__control-btn" onClick={prev} aria-label="Previous testimonial">
              <HiArrowLeft size={18} />
            </button>
            <button className="testimonials__control-btn" onClick={next} aria-label="Next testimonial">
              <HiArrowRight size={18} />
            </button>
          </motion.div>
        </motion.div>

        <div className="testimonials__slider">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              className="testimonials__slide"
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            >
              <div>
                <div className="testimonials__quote-mark">"</div>
                <p className="testimonials__quote">{t.quote}</p>
                <div className="testimonials__author">
                  <img className="testimonials__author-img" src={t.image} alt={t.name} loading="lazy" />
                  <div className="testimonials__author-info">
                    <span className="testimonials__author-name">{t.name}</span>
                    <span className="testimonials__author-role">{t.role}</span>
                  </div>
                </div>
              </div>
              <div className="testimonials__visual">
                <img src={t.visual} alt="Workspace" loading="lazy" />
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="testimonials__dots">
          {testimonials.map((_, i) => (
            <button
              key={i}
              className={`testimonials__dot ${i === current ? 'testimonials__dot--active' : ''}`}
              onClick={() => setCurrent(i)}
              aria-label={`Go to testimonial ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
