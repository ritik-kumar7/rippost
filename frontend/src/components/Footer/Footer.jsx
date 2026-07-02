import { motion } from 'framer-motion';
import { HiArrowUpRight } from 'react-icons/hi2';
import { fadeUp } from '../../animations/variants';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer" id="footer">
      <div className="footer__inner">
        <motion.div
          className="footer__top"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
        >
          <motion.div className="footer__brand" variants={fadeUp}>
            <a href="#" className="footer__logo">
              <img src="/logo.png" alt="RipPost" />
              <span className="footer__logo-text">RipPost</span>
            </a>
            <p className="footer__brand-desc">
              Paste your content once. Get it rewritten for every platform in seconds. 
              Built for Indian creators, priced in INR.
            </p>
            <div className="footer__social">
              <a href="#" className="footer__social-link" aria-label="Twitter">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
              </a>
              <a href="#" className="footer__social-link" aria-label="LinkedIn">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </a>
              <a href="#" className="footer__social-link" aria-label="YouTube">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                </svg>
              </a>
            </div>
          </motion.div>

          <motion.div className="footer__column" variants={fadeUp} custom={1}>
            <span className="footer__column-title">Product</span>
            <a href="#features" className="footer__link">Features</a>
            <a href="#pricing" className="footer__link">Pricing</a>
            <a href="#process" className="footer__link">How It Works</a>
            <a href="#faq" className="footer__link">FAQ</a>
          </motion.div>

          <motion.div className="footer__column" variants={fadeUp} custom={2}>
            <span className="footer__column-title">Company</span>
            <a href="#about" className="footer__link">About</a>
            <a href="#" className="footer__link">Blog</a>
            <a href="#" className="footer__link">Careers</a>
            <a href="mailto:hello@rippost.in" className="footer__link">Contact</a>
          </motion.div>

          <motion.div className="footer__column" variants={fadeUp} custom={3}>
            <span className="footer__column-title">Legal</span>
            <a href="#" className="footer__link">Privacy Policy</a>
            <a href="#" className="footer__link">Terms of Service</a>
            <a href="#" className="footer__link">Refund Policy</a>
          </motion.div>
        </motion.div>

        <div className="footer__bottom">
          <span className="footer__copyright">
            © {new Date().getFullYear()} RipPost. All rights reserved.
          </span>
          <div className="footer__bottom-links">
            <a href="#" className="footer__bottom-link">Privacy</a>
            <a href="#" className="footer__bottom-link">Terms</a>
            <a href="#" className="footer__bottom-link">Cookies</a>
          </div>
        </div>
      </div>

      <div className="footer__watermark">
        <span className="footer__watermark-text">RipPost</span>
      </div>
    </footer>
  );
}
