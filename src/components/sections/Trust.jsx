import { motion } from 'framer-motion';

const Trust = () => {
  const pillars = [
    {
      number: '01',
      title: 'Members-only access',
      desc: 'CRED is by invitation. Only those with a verified high credit score can join — keeping the community premium and exclusive.',
      accent: '#00e5ff',
    },
    {
      number: '02',
      title: 'Earn on every bill',
      desc: 'Every rupee paid earns CRED coins. Redeem them for cashback, travel, luxury brands, or mystery boxes.',
      accent: '#ff007f',
    },
    {
      number: '03',
      title: 'Zero compromise',
      desc: 'No hidden charges. No spam. No selling your data. Your financial integrity is the foundation we build on.',
      accent: '#39ff14',
    },
  ];

  return (
    <section className="relative py-16 md:py-32 bg-black px-6 overflow-hidden">
      {/* Section divider top */}
      <div className="section-divider mb-12 md:mb-24" />

      <div className="max-w-7xl mx-auto">

        {/* ── HEADER ──────────────────────────────── */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 md:gap-10 mb-12 md:mb-24">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <p className="text-[10px] uppercase tracking-[0.3em] text-white/30 font-bold mb-4">
              why CRED
            </p>
            <h2 className="text-[clamp(2.5rem,6vw,5rem)] font-bold leading-[0.95] tracking-tight uppercase text-white">
              built on<br />
              <span className="text-white/15">trust.</span>
            </h2>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-white/35 text-base sm:text-lg font-light max-w-sm leading-relaxed"
          >
            A community built around financial credibility. Every member is hand-verified — only the top tier gets in.
          </motion.p>
        </div>

        {/* ── THREE PILLARS ────────────────────────── */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-px bg-white/[0.05]">
          {pillars.map((pillar, i) => (
            <motion.div
              key={pillar.number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="bg-black p-10 lg:p-12 flex flex-col justify-between min-h-[340px] group cursor-default card-hover"
            >
              <div>
                <div
                  className="text-[10px] font-bold tracking-[0.3em] uppercase mb-8"
                  style={{ color: pillar.accent }}
                >
                  {pillar.number}
                </div>
                <h3 className="text-2xl lg:text-3xl font-bold text-white leading-tight mb-6 uppercase tracking-tight">
                  {pillar.title}
                </h3>
                <p className="text-white/30 text-sm font-light leading-relaxed">
                  {pillar.desc}
                </p>
              </div>

              {/* Animated accent line */}
              <div
                className="h-[2px] w-0 group-hover:w-full transition-all duration-500 ease-out mt-8"
                style={{ backgroundColor: pillar.accent }}
              />
            </motion.div>
          ))}
        </div>

        {/* ── MEMBERSHIP CARD GRAPHIC ──────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-12 md:mt-24 relative overflow-hidden border border-white/[0.06] p-8 sm:p-16"
        >
          {/* Background */}
          <div className="absolute inset-0 grid-pattern opacity-50" />
          <div
            className="absolute top-0 right-0 w-96 h-96 rounded-full"
            style={{ background: 'radial-gradient(circle, rgba(0,229,255,0.06) 0%, transparent 70%)' }}
          />

          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-12">
            <div className="max-w-xl">
              <p className="text-[10px] uppercase tracking-[0.3em] text-cred-accentTeal font-bold mb-4">exclusive access</p>
              <h3 className="text-3xl sm:text-4xl font-bold text-white uppercase leading-tight mb-4">
                The CRED Club.<br />
                Not everyone<br />qualifies.
              </h3>
              <p className="text-white/30 text-sm font-light leading-relaxed max-w-md">
                Only Indians with a credit score of 750+ are eligible. This isn't a barrier — it's our commitment to keeping the club worth being part of.
              </p>
            </div>

            {/* Abstract card visual */}
            <div className="flex gap-4 shrink-0">
              {[
                { bg: '#111', border: '#222', label: 'METAL', accent: '#ffd600' },
                { bg: '#0a0a0a', border: '#1a1a1a', label: 'BLACK', accent: '#ff007f' },
                { bg: '#050f10', border: '#003c45', label: 'CRED', accent: '#00e5ff' },
              ].map((card, i) => (
                <motion.div
                  key={card.label}
                  initial={{ rotate: (i - 1) * 8, y: i === 1 ? -8 : 8 }}
                  whileHover={{ y: -16, rotate: 0 }}
                  transition={{ type: 'spring', stiffness: 200, damping: 20 }}
                  className="w-[100px] h-[155px] sm:w-[130px] sm:h-[200px] flex flex-col justify-between p-4"
                  style={{
                    backgroundColor: card.bg,
                    border: `1px solid ${card.border}`,
                  }}
                >
                  <span className="text-[9px] font-bold uppercase tracking-widest" style={{ color: card.accent }}>
                    {card.label}
                  </span>
                  <div>
                    <div className="w-8 h-5 mb-2" style={{ background: card.accent, opacity: 0.2 }} />
                    <div className="text-[8px] font-bold text-white/20 uppercase tracking-widest">Member</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

      </div>

      {/* Section divider bottom */}
      <div className="section-divider mt-12 md:mt-24" />
    </section>
  );
};

export default Trust;
