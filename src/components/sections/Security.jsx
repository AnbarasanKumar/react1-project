import { motion } from 'framer-motion';
import { ShieldCheck, EyeOff, Lock, Fingerprint, Server, Globe } from 'lucide-react';

const pillars = [
  {
    icon: Lock,
    color: '#00e5ff',
    title: 'AES-256 encryption',
    desc: 'Every byte of your financial data is encrypted with the same standard used by global banks.',
  },
  {
    icon: ShieldCheck,
    color: '#39ff14',
    title: 'PCI-DSS Level 1',
    desc: 'Highest level of payment card industry compliance — validated annually by independent auditors.',
  },
  {
    icon: EyeOff,
    color: '#ff007f',
    title: 'Zero data monetization',
    desc: 'Your transaction history belongs to you. We never sell, share, or profile your financial behaviour.',
  },
  {
    icon: Fingerprint,
    color: '#ffd600',
    title: 'Biometric auth',
    desc: 'Face ID and fingerprint layers ensure only you can access your account, every single time.',
  },
  {
    icon: Server,
    color: '#00e5ff',
    title: 'Indian data residency',
    desc: 'All data is stored on India-based servers, fully compliant with RBI data localization mandates.',
  },
  {
    icon: Globe,
    color: '#ff9100',
    title: '99.99% uptime SLA',
    desc: 'Enterprise-grade infrastructure ensures your payments are always processed, on time, every time.',
  },
];

const Security = () => {
  return (
    <section id="security" className="relative py-16 md:py-32 bg-[#030303] px-6 overflow-hidden">

      {/* Background grid */}
      <div className="absolute inset-0 grid-pattern opacity-80 pointer-events-none" />

      {/* Green radial glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(57,255,20,0.04) 0%, transparent 70%)' }}
      />

      <div className="max-w-7xl mx-auto relative z-10">

        {/* ── HEADER ─────────────────────────────── */}
        <div className="mb-10 md:mb-20">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-[10px] uppercase tracking-[0.3em] text-white/25 font-bold mb-5"
          >
            security & privacy
          </motion.p>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="text-[clamp(2.5rem,6vw,5rem)] font-bold leading-[0.9] tracking-tight uppercase text-white"
            >
              we treat your<br />
              <span className="text-white/15">money as ours.</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-white/30 text-sm font-light max-w-xs leading-relaxed"
            >
              Security is not a feature — it's the architecture everything else is built on.
            </motion.p>
          </div>
        </div>

        {/* ── SECURITY TERMINAL CARD ──────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-10 md:mb-20 border border-white/[0.06] bg-black p-6 sm:p-8 font-mono"
        >
          {/* Terminal header */}
          <div className="flex items-center gap-2 mb-6 pb-4 border-b border-white/[0.05]">
            <div className="w-2.5 h-2.5 rounded-full bg-red-500/40" />
            <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/40" />
            <div className="w-2.5 h-2.5 rounded-full bg-green-500/40" />
            <span className="ml-4 text-[10px] text-white/20 uppercase tracking-widest">cred_security_audit.log</span>
          </div>

          {/* Terminal lines */}
          <div className="space-y-2">
            {[
              { prefix: '›', text: 'Initializing CRED security layer...', color: 'text-white/30' },
              { prefix: '✓', text: 'AES-256 encryption: ACTIVE', color: 'text-cred-accentGreen' },
              { prefix: '✓', text: 'PCI-DSS Level 1 compliance: VERIFIED', color: 'text-cred-accentGreen' },
              { prefix: '✓', text: 'Biometric authentication: ENABLED', color: 'text-cred-accentGreen' },
              { prefix: '✓', text: 'Data residency — IN-MUMBAI-1: CONFIRMED', color: 'text-cred-accentGreen' },
              { prefix: '✓', text: 'Zero data monetization policy: ENFORCED', color: 'text-cred-accentGreen' },
              { prefix: '›', text: 'System status: ALL CHECKS PASSED ■', color: 'text-cred-accentTeal' },
            ].map((line, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.4 }}
                className={`flex items-center gap-3 text-[11px] sm:text-xs tracking-wide ${line.color}`}
              >
                <span className="shrink-0 w-4">{line.prefix}</span>
                <span>{line.text}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* ── PILLARS GRID ────────────────────────── */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-white/[0.05]">
          {pillars.map((pillar, i) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.07 }}
                className="group bg-[#030303] p-8 flex flex-col gap-5 card-hover cursor-default"
              >
                <div
                  className="w-10 h-10 flex items-center justify-center border transition-all duration-300 group-hover:scale-110"
                  style={{
                    borderColor: `${pillar.color}20`,
                    backgroundColor: `${pillar.color}06`,
                  }}
                >
                  <Icon className="w-4 h-4" style={{ color: pillar.color }} />
                </div>
                <div>
                  <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-2">{pillar.title}</h3>
                  <p className="text-white/25 text-xs font-light leading-relaxed">{pillar.desc}</p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* ── CTA BANNER ──────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-10 md:mt-16 flex flex-col sm:flex-row items-center justify-between gap-6 border border-cred-accentGreen/20 p-6 md:p-8 bg-cred-accentGreen/[0.02] text-center sm:text-left"
        >
          <div className="flex items-center gap-4">
            <div className="w-2 h-2 rounded-full bg-cred-accentGreen animate-pulse" />
            <span className="text-sm font-bold text-white uppercase tracking-wide">System secure — all payment channels protected</span>
          </div>
          <button
            onClick={() => alert('Security report available for enterprise clients.')}
            className="shrink-0 px-6 py-3 border border-cred-accentGreen/30 text-cred-accentGreen text-[11px] font-bold uppercase tracking-[0.2em] hover:bg-cred-accentGreen hover:text-black transition-all duration-200"
          >
            View security report →
          </button>
        </motion.div>

      </div>
    </section>
  );
};

export default Security;
