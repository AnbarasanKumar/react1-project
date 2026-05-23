import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';

const CountUp = ({ end, suffix = '' }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const animated = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !animated.current) {
        animated.current = true;
        const frames = 80;
        const increment = end / frames;
        let current = 0;
        let frame = 0;
        const timer = setInterval(() => {
          frame++;
          current += increment;
          if (frame >= frames) {
            setCount(end);
            clearInterval(timer);
          } else {
            setCount(Math.ceil(current));
          }
        }, 20);
      }
    }, { threshold: 0.2 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [end]);

  return (
    <span ref={ref} className="stat-number">
      {count.toLocaleString()}{suffix}
    </span>
  );
};

const quotes = [
  {
    id: 1,
    text: 'Paying credit card bills went from a chore to something I look forward to. The rewards alone make CRED worth it.',
    name: 'Priya Menon',
    handle: '@priyamenon_fin',
    since: '2021',
    accent: '#00e5ff',
    stat: '₹18,400 saved',
  },
  {
    id: 2,
    text: 'The NeoPOP design is unlike anything I have seen in a fintech app. It actually feels premium - not just another bank dashboard.',
    name: 'Arjun Kapoor',
    handle: '@arjunkapoor',
    since: '2022',
    accent: '#ff007f',
    stat: '4.2M coins earned',
  },
  {
    id: 3,
    text: "Three years, every bill on time, and CRED has paid me back in experiences I wouldn't have had otherwise. Best fintech decision.",
    name: 'Kavya Reddy',
    handle: '@kavyareddy_k',
    since: '2020',
    accent: '#39ff14',
    stat: '36 months streak',
  },
];

const Testimonials = () => {
  const [active, setActive] = useState(0);

  return (
    <section id="testimonials" className="relative py-16 md:py-32 bg-black px-6 overflow-hidden">

      <div className="max-w-7xl mx-auto">

        {/* ── HEADER ─────────────────────────────── */}
        <div className="mb-12 md:mb-24">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-[10px] uppercase tracking-[0.3em] text-white/25 font-bold mb-5"
          >
            community
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="text-[clamp(2.5rem,6vw,5rem)] font-bold leading-[0.9] tracking-tight uppercase text-white"
          >
            45 million<br />
            <span className="text-white/15">strong.</span>
          </motion.h2>
        </div>

        {/* ── STATS ROW ──────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-white/[0.05] mb-12 md:mb-24"
        >
          {[
            { num: 45, suffix: 'M+', label: 'Active Members', color: '#00e5ff' },
            { num: 4.8, suffix: '★', label: 'App Store Rating', color: '#ffd600' },
            { num: 99, suffix: '%', label: 'Payment Success Rate', color: '#39ff14' },
            { num: 0, suffix: ' fees', label: 'Membership Cost', color: '#ff007f' },
          ].map((stat, i) => (
            <div key={i} className="bg-black p-8 lg:p-10 flex flex-col justify-between gap-4">
              <div
                className="text-4xl sm:text-5xl font-bold tracking-tight"
                style={{ color: stat.color }}
              >
                <CountUp end={stat.num} suffix={stat.suffix} />
              </div>
              <div>
                <div className="text-white/20 text-[10px] uppercase tracking-[0.2em] font-bold">
                  {stat.label}
                </div>
              </div>
            </div>
          ))}
        </motion.div>

        {/* ── TESTIMONIALS BLOCK ─────────────────── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start">

          {/* Quote selector tabs */}
          <div className="lg:col-span-4 flex lg:flex-col gap-3">
            {quotes.map((q, i) => (
              <button
                key={q.id}
                onClick={() => setActive(i)}
                className={`
                  flex-1 lg:flex-none text-left px-5 py-4 border transition-all duration-300
                  ${active === i ? 'border-white/20 bg-white/[0.03]' : 'border-white/[0.05] hover:border-white/10'}
                `}
              >
                <div
                  className="text-[9px] uppercase tracking-[0.25em] font-bold mb-1 transition-colors"
                  style={{ color: active === i ? q.accent : 'rgba(255,255,255,0.2)' }}
                >
                  {q.stat}
                </div>
                <div className={`text-sm font-bold transition-colors ${active === i ? 'text-white' : 'text-white/30'}`}>
                  {q.name}
                </div>
                <div className="text-[10px] text-white/20 font-light">{q.handle}</div>
              </button>
            ))}
          </div>

          {/* Active quote */}
          <div className="lg:col-span-8">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: 'easeOut' }}
              className="relative p-8 sm:p-12 border border-white/[0.06] bg-[#050505] overflow-hidden"
            >
              {/* Accent glow */}
              <div
                className="absolute top-0 left-0 w-64 h-64 rounded-full pointer-events-none"
                style={{ background: `radial-gradient(circle, ${quotes[active].accent}08 0%, transparent 70%)` }}
              />

              {/* Quote mark */}
              <div
                className="text-[120px] font-bold leading-none absolute top-4 right-8 pointer-events-none select-none"
                style={{ color: `${quotes[active].accent}08` }}
              >
                "
              </div>

              <p className="relative text-2xl sm:text-3xl font-light text-white/80 leading-relaxed mb-10">
                "{quotes[active].text}"
              </p>

              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm font-bold text-white">{quotes[active].name}</div>
                  <div className="text-[10px] uppercase tracking-widest text-white/25 mt-1">
                    Member since {quotes[active].since}
                  </div>
                </div>
                <div
                  className="px-4 py-2 text-[10px] font-bold uppercase tracking-widest"
                  style={{
                    color: quotes[active].accent,
                    border: `1px solid ${quotes[active].accent}30`,
                    backgroundColor: `${quotes[active].accent}08`,
                  }}
                >
                  {quotes[active].stat}
                </div>
              </div>

              {/* Accent bar */}
              <div
                className="absolute bottom-0 left-0 h-[2px] w-full"
                style={{ background: `linear-gradient(90deg, ${quotes[active].accent}, transparent)` }}
              />
            </motion.div>

            {/* Navigation dots */}
            <div className="flex items-center gap-3 mt-6">
              {quotes.map((q, i) => (
                <button
                  key={q.id}
                  onClick={() => setActive(i)}
                  className="transition-all duration-300"
                  style={{
                    width: active === i ? '32px' : '8px',
                    height: '2px',
                    backgroundColor: active === i ? q.accent : 'rgba(255,255,255,0.15)',
                  }}
                />
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default Testimonials;
