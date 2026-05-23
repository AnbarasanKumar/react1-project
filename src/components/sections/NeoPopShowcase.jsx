import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const variants = [
  {
    id: 'teal',
    label: 'CRED Pay',
    color: '#00e5ff',
    bg: '#001a1f',
    shadow: '#00e5ff',
    desc: 'Instant UPI & card payments',
    tag: 'PAY',
  },
  {
    id: 'pink',
    label: 'CRED Rewards',
    color: '#ff007f',
    bg: '#1a0010',
    shadow: '#ff007f',
    desc: 'Premium cashback & offers',
    tag: 'WIN',
  },
  {
    id: 'green',
    label: 'CRED Score',
    color: '#39ff14',
    bg: '#001a00',
    shadow: '#39ff14',
    desc: 'Live credit score tracking',
    tag: 'GROW',
  },
  {
    id: 'gold',
    label: 'CRED Travel',
    color: '#ffd600',
    bg: '#1a1400',
    shadow: '#ffd600',
    desc: 'Flights, hotels & experiences',
    tag: 'ESCAPE',
  },
];

const NeoPopShowcase = () => {
  const [active, setActive] = useState(0);
  const [depth, setDepth] = useState(6);
  const [btnText, setBtnText] = useState('PAY NOW');
  const current = variants[active];

  return (
    <section
      id="neopop-showcase"
      className="relative py-16 md:py-32 bg-[#050505] px-6 overflow-hidden"
    >
      {/* Background noise grid */}
      <div className="absolute inset-0 grid-pattern-sm opacity-60 pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">

        {/* ── HEADER ─────────────────────────────── */}
        <div className="mb-12 md:mb-20">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-[10px] uppercase tracking-[0.3em] text-white/25 font-bold mb-5"
          >
            design architecture
          </motion.p>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="text-[clamp(2.5rem,6vw,5rem)] font-bold leading-[0.9] tracking-tight uppercase text-white"
            >
              the neopop<br />
              <span className="text-white/15">ui system.</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-white/30 text-sm font-light max-w-xs leading-relaxed"
            >
              Flat 3D geometry meets stark shadows. A design language built for tactile digital interaction.
            </motion.p>
          </div>
        </div>

        {/* ── MAIN SHOWCASE LAYOUT ────────────────── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">

          {/* LEFT — Mode Selector */}
          <div className="lg:col-span-4 flex flex-col gap-2">
            {variants.map((v, i) => (
              <motion.button
                key={v.id}
                onClick={() => setActive(i)}
                whileHover={{ x: 4 }}
                transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                className={`
                  group flex items-center justify-between px-5 py-4 border text-left transition-all duration-200
                  ${active === i
                    ? 'border-white/20 bg-white/[0.04]'
                    : 'border-white/[0.05] bg-transparent hover:border-white/10'
                  }
                `}
              >
                <div>
                  <div
                    className="text-[9px] uppercase tracking-[0.25em] font-bold mb-1"
                    style={{ color: active === i ? v.color : 'rgba(255,255,255,0.2)' }}
                  >
                    {v.tag}
                  </div>
                  <div className={`text-sm font-bold uppercase tracking-wide ${active === i ? 'text-white' : 'text-white/30'}`}>
                    {v.label}
                  </div>
                </div>
                <div
                  className="w-2 h-2 rounded-full transition-all duration-300"
                  style={{ backgroundColor: active === i ? v.color : 'transparent', boxShadow: active === i ? `0 0 8px ${v.color}` : 'none' }}
                />
              </motion.button>
            ))}

            {/* Depth slider */}
            <div className="mt-6 px-5 py-5 border border-white/[0.05] bg-black">
              <div className="flex justify-between items-center mb-3">
                <span className="text-[10px] uppercase tracking-[0.2em] text-white/25 font-bold">Shadow depth</span>
                <span className="font-mono text-xs text-white/60">{depth}px</span>
              </div>
              <input
                type="range"
                min="2"
                max="14"
                step="2"
                value={depth}
                onChange={(e) => setDepth(Number(e.target.value))}
                className="w-full cursor-pointer"
                style={{ accentColor: current.color }}
              />
            </div>

            {/* Button text input */}
            <div className="px-5 py-5 border border-white/[0.05] bg-black">
              <div className="text-[10px] uppercase tracking-[0.2em] text-white/25 font-bold mb-3">Button label</div>
              <input
                type="text"
                value={btnText}
                onChange={(e) => setBtnText(e.target.value.toUpperCase())}
                maxLength={16}
                className="w-full bg-transparent border border-white/10 px-3 py-2 text-xs text-white font-mono uppercase tracking-wider focus:outline-none focus:border-white/30"
              />
            </div>
          </div>

          {/* RIGHT — Live Preview */}
          <div className="lg:col-span-8 relative min-h-[500px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.35, ease: 'easeOut' }}
                className="h-full flex flex-col items-center justify-center gap-14 p-10 sm:p-16 relative overflow-hidden border border-white/[0.05]"
                style={{ backgroundColor: current.bg }}
              >
                {/* Background glow */}
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{ background: `radial-gradient(circle at 50% 40%, ${current.color}10 0%, transparent 65%)` }}
                />

                {/* Live NeoPOP card */}
                <motion.div
                  whileHover={{
                    x: -(depth / 2),
                    y: -(depth / 2),
                    transition: { type: 'spring', stiffness: 300, damping: 25 }
                  }}
                  className="w-full max-w-sm p-6 aspect-[1.8/1] flex flex-col justify-between relative cursor-pointer select-none"
                  style={{
                    backgroundColor: current.color,
                    border: `2px solid #000`,
                    boxShadow: `${depth}px ${depth}px 0px 0px ${current.color}40`,
                    color: '#000',
                  }}
                >
                  <div className="flex justify-between items-start">
                    <span className="text-[10px] font-bold uppercase tracking-[0.2em] opacity-60">neopop preview</span>
                    <span className="font-mono text-xs font-bold opacity-60">v2.0</span>
                  </div>
                  <div>
                    <div className="text-2xl font-bold uppercase tracking-tight leading-none mb-1">{current.label}</div>
                    <div className="text-[11px] font-medium opacity-60 uppercase tracking-wider">{current.desc}</div>
                  </div>
                </motion.div>

                {/* Live NeoPOP button */}
                <div className="flex flex-col items-center gap-4">
                  <span className="text-[9px] tracking-[0.3em] font-bold text-white/20 uppercase">live button preview</span>
                  <motion.button
                    whileHover={{
                      x: -(depth / 3),
                      y: -(depth / 3),
                      transition: { type: 'spring', stiffness: 400, damping: 20 }
                    }}
                    whileTap={{
                      x: depth / 2,
                      y: depth / 2,
                      boxShadow: '0px 0px 0px 0px #000'
                    }}
                    onClick={() => alert('NeoPOP interaction!')}
                    className="px-8 py-4 text-[11px] font-bold uppercase tracking-[0.2em] border-2 border-black cursor-pointer"
                    style={{
                      backgroundColor: current.color,
                      color: '#000',
                      boxShadow: `${depth}px ${depth}px 0px 0px #000000`,
                    }}
                  >
                    {btnText || 'CLICK ME'}
                  </motion.button>
                </div>

                {/* Code snippet */}
                <div className="w-full max-w-sm">
                  <div className="text-[9px] uppercase tracking-[0.2em] text-white/20 font-bold mb-2">css output</div>
                  <pre className="text-[9px] font-mono p-4 border border-white/10 bg-black/40 text-white/40 overflow-x-auto leading-relaxed">
{`box-shadow: ${depth}px ${depth}px 0px ${current.color}40;
border: 2px solid #000000;
background: ${current.color};`}
                  </pre>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

        </div>
      </div>
    </section>
  );
};

export default NeoPopShowcase;
