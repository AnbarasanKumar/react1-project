import { useState, useEffect } from 'react';
import Hero from './components/sections/Hero';
import Trust from './components/sections/Trust';
import Features from './components/sections/Features';
import NeoPopShowcase from './components/sections/NeoPopShowcase';
import Testimonials from './components/sections/Testimonials';
import Security from './components/sections/Security';
import Footer from './components/sections/Footer';
import { Menu, X } from 'lucide-react';

function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      setIsScrolled(scrollY > 60);
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? (scrollY / docHeight) * 100 : 0);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'features', targetId: 'features' },
    { label: 'design system', targetId: 'neopop-showcase' },
    { label: 'security', targetId: 'security' },
    { label: 'community', targetId: 'testimonials' },
  ];

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMobileMenuOpen(false);
  };

  return (
    <div className="relative min-h-screen bg-black text-white font-sans select-none overflow-x-hidden">
      
      {/* Noise texture overlay */}
      <div className="noise-overlay" />
      
      {/* Scroll progress bar */}
      <div 
        className="fixed top-0 left-0 z-[100] h-[2px] progress-bar transition-all duration-100"
        style={{ width: `${scrollProgress}%` }}
      />

      {/* ── NAVIGATION ─────────────────────────────────────────── */}
      <header
        className={`
          fixed top-0 left-0 w-full z-50
          transition-all duration-500 ease-in-out
          ${isScrolled
            ? 'py-3 glass-dark border-b border-white/[0.06]'
            : 'py-6 bg-transparent'
          }
        `}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-10 flex justify-between items-center">
          
          {/* Logo */}
          <div
            className="flex items-center gap-3 cursor-pointer group"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            <div className="w-8 h-8 bg-white flex items-center justify-center font-black text-black text-sm tracking-tight group-hover:bg-cred-accentTeal transition-colors duration-300">
              C
            </div>
            <span className="text-base font-bold tracking-[0.3em] text-white uppercase">CRED</span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-10">
            {navLinks.map((link) => (
              <button
                key={link.label}
                onClick={() => scrollToSection(link.targetId)}
                className="text-[11px] uppercase tracking-[0.15em] font-medium text-white/40 hover:text-white transition-colors duration-200 animated-underline cursor-pointer"
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* Header CTA */}
          <div className="hidden md:flex items-center gap-4">
            <button
              onClick={() => scrollToSection('features')}
              className="text-[11px] uppercase tracking-[0.15em] font-bold text-white/60 hover:text-white transition-colors"
            >
              Sign in
            </button>
            <button
              onClick={() => alert('Welcome to CRED. Verification started.')}
              className="px-5 py-2.5 bg-white text-black text-[11px] font-bold uppercase tracking-[0.15em] hover:bg-cred-accentTeal transition-colors duration-200"
            >
              Join Now
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-white/60 hover:text-white transition-colors"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 top-0 bg-black z-40 flex flex-col p-8 pt-24 md:hidden animate-fade-in">
          <div className="flex flex-col gap-2 flex-1">
            {navLinks.map((link, i) => (
              <button
                key={link.label}
                onClick={() => scrollToSection(link.targetId)}
                className="text-left py-4 text-2xl font-bold text-white/40 hover:text-white border-b border-white/5 transition-colors"
                style={{ animationDelay: `${i * 0.05}s` }}
              >
                {link.label}
              </button>
            ))}
          </div>
          <button
            onClick={() => alert('Welcome to CRED. Verification started.')}
            className="w-full py-4 bg-white text-black text-sm font-bold uppercase tracking-widest hover:bg-cred-accentTeal transition-colors mt-8"
          >
            Join Club
          </button>
        </div>
      )}

      {/* ── MAIN CONTENT ───────────────────────────────────────── */}
      <main>
        <Hero />
        <Trust />
        <Features />
        <NeoPopShowcase />
        <Testimonials />
        <Security />
      </main>

      <Footer />
    </div>
  );
}

export default App;
