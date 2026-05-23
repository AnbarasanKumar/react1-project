import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { ArrowRight, Zap } from 'lucide-react';

const Hero = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  const tickerItems = [
    'PAY BILLS', '•', 'EARN REWARDS', '•', 'BUILD CREDIT', '•',
    'EXCLUSIVE CLUB', '•', 'PREMIUM MEMBERS', '•', '45M+ USERS', '•',
    'CRED COINS', '•', 'ZERO FEES', '•', 'BANK-GRADE SECURITY', '•',
  ];

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex flex-col bg-black overflow-hidden"
    >
      {/* Grid background */}
      <div className="absolute inset-0 grid-pattern opacity-100 pointer-events-none" />

      {/* Radial spotlight center */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(0,229,255,0.04) 0%, transparent 70%)'
          }}
        />
      </div>

      {/* Subtle top border accent */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      <motion.div
        style={{ y, opacity }}
        className="flex-1 flex flex-col items-center justify-center px-6 pt-24 md:pt-32 pb-10 z-10 relative"
      >
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="inline-flex items-center gap-2 mb-8 md:mb-10 px-4 py-2 border border-white/10 bg-white/[0.02]"
        >
          <Zap className="w-3 h-3 text-cred-accentTeal" />
          <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-white/50">
            exclusively for the credit worthy
          </span>
          <span className="w-1.5 h-1.5 rounded-full bg-cred-accentTeal animate-pulse" />
        </motion.div>

        {/* Main headline */}
        <div className="text-center max-w-5xl mx-auto mb-8">
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="text-[clamp(3rem,10vw,9rem)] font-bold leading-[0.9] tracking-tight uppercase"
          >
            <span className="block text-white">pay bills.</span>
            <span className="block text-white/15">earn more.</span>
          </motion.h1>
        </div>

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="text-center text-base sm:text-lg text-white/35 max-w-xl leading-relaxed mb-12 font-light"
        >
          India's most rewarding members club — for those who pay their credit card bills on time, every time.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.45 }}
          className="flex flex-col sm:flex-row items-center gap-4"
        >
          <button
            onClick={() => document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' })}
            className="group flex items-center gap-3 px-8 py-4 bg-white text-black text-[11px] font-bold uppercase tracking-[0.2em] hover:bg-cred-accentTeal transition-colors duration-200"
          >
            Explore Benefits
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
          <button
            onClick={() => document.getElementById('neopop-showcase')?.scrollIntoView({ behavior: 'smooth' })}
            className="flex items-center gap-3 px-8 py-4 border border-white/20 text-white/60 text-[11px] font-bold uppercase tracking-[0.2em] hover:border-white/50 hover:text-white transition-all duration-200"
          >
            Design System
          </button>
        </motion.div>

        {/* Stat row */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="flex flex-col sm:flex-row items-center gap-8 sm:gap-16 mt-10 md:mt-16 pt-10 md:pt-12 border-t border-white/[0.06] w-full max-w-2xl justify-center"
        >
          {[
            { num: '45M+', label: 'Members' },
            { num: '4.8★', label: 'App Store' },
            { num: '₹0', label: 'Membership fee' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-xl sm:text-2xl font-bold text-white stat-number">{stat.num}</div>
              <div className="text-[10px] uppercase tracking-widest text-white/25 mt-1">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* ── TICKER / MARQUEE STRIP ──────────────── */}
      <div className="border-t border-b border-white/[0.06] py-4 overflow-hidden bg-black/50 backdrop-blur-sm z-20">
        <div className="ticker-wrap">
          <div className="ticker-content">
            {[...tickerItems, ...tickerItems].map((item, i) => (
              <span
                key={i}
                className={`
                  mx-6 text-[11px] uppercase tracking-[0.2em] font-bold whitespace-nowrap
                  ${item === '•' ? 'text-cred-accentTeal' : 'text-white/20'}
                `}
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
