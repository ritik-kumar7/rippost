import { useState, useEffect } from 'react';
import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import About from './components/About/About';
import Marquee from './components/Marquee/Marquee';
import Services from './components/Services/Services';
import Process from './components/Process/Process';
import InteractiveEditor from './components/InteractiveEditor/InteractiveEditor';
import ImageBreak from './components/ImageBreak/ImageBreak';
import Features from './components/Features/Features';
import Showcase from './components/Showcase/Showcase';
import WhyChoose from './components/WhyChoose/WhyChoose';
import Industries from './components/Industries/Industries';
import Testimonials from './components/Testimonials/Testimonials';
import Pricing from './components/Pricing/Pricing';
import TechStack from './components/TechStack/TechStack';
import Awards from './components/Awards/Awards';
import Pipeline from './components/Pipeline/Pipeline';
import FAQ from './components/FAQ/FAQ';
import CTA from './components/CTA/CTA';
import Footer from './components/Footer/Footer';
import Dashboard from './dashboard/Dashboard';

export default function App() {
  const getRoute = () => {
    const path = window.location.pathname;
    if (path === '/dashboard' || path === '/dashboard/') {
      return '/dashboard';
    }
    return window.location.hash || '#/';
  };

  const [currentPath, setCurrentPath] = useState(getRoute);

  useEffect(() => {
    const handleLocationChange = () => {
      setCurrentPath(getRoute());
    };
    window.addEventListener('hashchange', handleLocationChange);
    window.addEventListener('popstate', handleLocationChange);
    
    return () => {
      window.removeEventListener('hashchange', handleLocationChange);
      window.removeEventListener('popstate', handleLocationChange);
    };
  }, []);

  const isDashboardRoute = currentPath === '/dashboard' || currentPath.startsWith('#/dashboard');

  /* Initialize Lenis smooth scroll */
  useEffect(() => {
    if (isDashboardRoute) {
      return;
    }
    
    let lenis;
    const initLenis = async () => {
      try {
        const Lenis = (await import('@studio-freight/lenis')).default;
        lenis = new Lenis({
          duration: 1.2,
          easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
          touchMultiplier: 2,
          smooth: true,
        });

        function raf(time) {
          lenis.raf(time);
          requestAnimationFrame(raf);
        }
        requestAnimationFrame(raf);
      } catch (e) {
        console.warn('Lenis not available, falling back to native scroll');
      }
    };
    initLenis();

    return () => {
      if (lenis) lenis.destroy();
    };
  }, [currentPath, isDashboardRoute]);

  if (isDashboardRoute) {
    return <Dashboard />;
  }

  return (
    <>
      <Navbar />
      
      {/* 1. Editorial Hero */}
      <Hero />

      {/* Live Interactive Playground */}
      <InteractiveEditor />

      {/* 2. Infinite Marquee */}
      <Marquee
        items={[
          'Twitter',
          'LinkedIn',
          'Instagram',
          'Email',
          'YouTube',
          'Content',
          'Repurpose',
          'Create',
        ]}
        speed={35}
      />

      {/* 3. Brand Story / About */}
      <About />

      {/* 4. Full-width Image Break */}
      <ImageBreak
        image="https://images.unsplash.com/photo-1497032628192-86f99bcd76bc?w=1400&q=80&auto=format"
        quote='The future of content is not <em>creating more</em> — it is getting more from what you already create.'
        author="— RipPost Philosophy"
      />

      {/* 5. Services / Output Formats */}
      <Services />

      {/* 6. How It Works */}
      <Process />

      {/* 7. Features Deep Dive */}
      <Features />

      {/* 8. Reverse Marquee */}
      <Marquee
        items={[
          'Fast',
          'Affordable',
          'India-First',
          'AI-Powered',
          'Platform-Native',
          'Seamless',
        ]}
        reverse
        speed={40}
      />

      {/* 9. Showcase / Use Cases Gallery */}
      <Showcase />

      {/* 10. Why Choose Us Comparison */}
      <WhyChoose />

      {/* 11. Image Break 2 */}
      <ImageBreak
        image="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1400&q=80&auto=format"
        quote='Built for the <em>Indian creator economy</em> — 100M+ creators who deserve affordable, world-class tools.'
      />

      {/* 12. Who It's For */}
      <Industries />

      {/* 13. Testimonials */}
      <Testimonials />

      {/* 14. Pricing */}
      <Pricing />

      {/* 15. Tech Stack */}
      <TechStack />

      {/* 16. Competitive Edge / Awards */}
      <Awards />

      {/* 17. The Creator Pipeline */}
      <Pipeline />

      {/* 18. FAQ */}
      <FAQ />

      {/* 19. Final CTA */}
      <CTA />

      {/* 20. Premium Footer */}
      <Footer />
    </>
  );
}
