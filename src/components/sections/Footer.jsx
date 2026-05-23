import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const links = {
    product: [
      'Credit card payment',
      'Credit score check',
      'CRED pay',
      'CRED coins',
      'Rewards store',
      'CRED travel',
    ],
    company: [
      'About CRED',
      'Careers',
      'Press kit',
      'Blog',
      'Investor relations',
    ],
    legal: [
      'Privacy policy',
      'Terms of service',
      'Data protection',
      'Cookie settings',
      'Security disclosure',
    ],
  };

  const socials = [
    { label: 'X', href: '#' },
    { label: 'IG', href: '#' },
    { label: 'LI', href: '#' },
    { label: 'YT', href: '#' },
  ];

  return (
    <footer className="relative bg-black border-t border-white/[0.06] overflow-hidden">

      {/* ── BIG BRAND BLOCK ────────────────────── */}
      <div className="relative border-b border-white/[0.06] overflow-hidden">
        <div className="absolute inset-0 grid-pattern opacity-60 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16 md:py-28 flex flex-col lg:flex-row items-start lg:items-end justify-between gap-12 relative z-10">
          
          {/* Big wordmark */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <p className="text-[10px] uppercase tracking-[0.3em] text-white/25 font-bold mb-6">
              members only
            </p>
            <div className="text-[clamp(4rem,14vw,11rem)] font-bold leading-none tracking-tight uppercase text-white/[0.07] select-none">
              CRED
            </div>
          </motion.div>

          {/* Join CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="flex flex-col gap-6 max-w-sm"
          >
            <p className="text-white/35 text-base font-light leading-relaxed">
              Ready to be rewarded for your financial discipline? Join India's most exclusive club.
            </p>
            <button
              onClick={() => alert('Welcome to CRED!')}
              className="group w-fit flex items-center gap-3 px-8 py-4 bg-white text-black text-[11px] font-bold uppercase tracking-[0.2em] hover:bg-cred-accentTeal transition-colors duration-200"
            >
              Join CRED
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </button>
          </motion.div>
        </div>
      </div>

      {/* ── LINKS GRID ─────────────────────────── */}
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-12 md:py-16">
        <div className="grid grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-16">

          {/* Brand column */}
          <div className="col-span-2 lg:col-span-4">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-7 h-7 bg-white flex items-center justify-center font-black text-black text-sm">
                C
              </div>
              <span className="text-sm font-bold tracking-[0.3em] text-white uppercase">CRED</span>
            </div>
            <p className="text-white/25 text-xs font-light leading-relaxed max-w-xs mb-6">
              A members-only club rewarding those who pay their credit card bills on time. Verified. Exclusive. Premium.
            </p>
            {/* Socials */}
            <div className="flex gap-3">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  className="w-8 h-8 border border-white/[0.08] flex items-center justify-center text-[10px] font-bold text-white/30 hover:border-white/30 hover:text-white transition-all duration-200"
                >
                  {s.label}
                </a>
              ))}
            </div>
          </div>

          {/* Product */}
          <div className="col-span-1 lg:col-span-3">
            <h4 className="text-[9px] uppercase tracking-[0.3em] text-white/20 font-bold mb-5">Product</h4>
            <ul className="space-y-3">
              {links.product.map((l) => (
                <li key={l}>
                  <a
                    href="#"
                    className="text-xs text-white/30 hover:text-white transition-colors duration-200 font-light"
                  >
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div className="col-span-1 lg:col-span-2">
            <h4 className="text-[9px] uppercase tracking-[0.3em] text-white/20 font-bold mb-5">Company</h4>
            <ul className="space-y-3">
              {links.company.map((l) => (
                <li key={l}>
                  <a
                    href="#"
                    className="text-xs text-white/30 hover:text-white transition-colors duration-200 font-light"
                  >
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div className="col-span-2 lg:col-span-3">
            <h4 className="text-[9px] uppercase tracking-[0.3em] text-white/20 font-bold mb-5">Legal</h4>
            <ul className="space-y-3">
              {links.legal.map((l) => (
                <li key={l}>
                  <a
                    href="#"
                    className="text-xs text-white/30 hover:text-white transition-colors duration-200 font-light"
                  >
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>

        </div>
      </div>

      {/* ── BOTTOM BAR ─────────────────────────── */}
      <div className="border-t border-white/[0.05]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="text-[10px] text-white/15 font-light">
            © {currentYear} CRED clone. Built for demonstration only.
          </span>
          <div className="flex items-center gap-6">
            <span className="text-[10px] text-white/15 font-light">
              Made with React + Tailwind
            </span>
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-cred-accentGreen animate-pulse" />
              <span className="text-[10px] text-white/15 font-light">All systems operational</span>
            </div>
          </div>
        </div>
      </div>

    </footer>
  );
};

export default Footer;
