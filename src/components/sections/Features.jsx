import { motion } from 'framer-motion';
import { 
  CreditCard, Gift, TrendingUp, Wallet, Coins, CircleDollarSign
} from 'lucide-react';

const featureList = [
  {
    id: 'cc-pay',
    icon: CreditCard,
    accentColor: '#00e5ff',
    tag: '01',
    title: 'Credit card payments',
    description: 'Pay any credit card bill in seconds. Get instant confirmations, smart reminders, and credit limit restoration alerts.',
  },
  {
    id: 'rewards',
    icon: Gift,
    accentColor: '#ff007f',
    tag: '02',
    title: 'Exclusive rewards',
    description: 'Access curated rewards from luxury partner brands. Trade CRED coins for experiences, vouchers, and mystery jackpots.',
  },
  {
    id: 'credit-score',
    icon: TrendingUp,
    accentColor: '#39ff14',
    tag: '03',
    title: 'Credit score tracking',
    description: 'Monitor live Experian & CRIF scores. Receive smart alerts on score changes, credit utilization, and risk indicators.',
  },
  {
    id: 'upi-pay',
    icon: Wallet,
    accentColor: '#ffd600',
    tag: '04',
    title: 'Seamless UPI payments',
    description: 'Lightning-fast UPI transfers with multi-layer protection. Send money, scan QR, pay directly from any bank account.',
  },
  {
    id: 'coins',
    icon: Coins,
    accentColor: '#ff9100',
    tag: '05',
    title: 'CRED coins',
    description: 'Earn CRED coins on every bill paid. Stack them up and burn them to win cashback or access exclusive flash sales.',
  },
  {
    id: 'cashback',
    icon: CircleDollarSign,
    accentColor: '#00e5ff',
    tag: '06',
    title: 'Guaranteed cashback',
    description: 'Assured cashback credited directly to your credit card balance. Every billing cycle, watch your card balance shrink.',
  },
];

const Features = () => {
  return (
    <section id="features" className="relative py-16 md:py-32 bg-black px-6 overflow-hidden">
      
      {/* Subtle radial glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(0,229,255,0.03) 0%, transparent 70%)' }}
      />

      <div className="max-w-7xl mx-auto">

        {/* ── HEADER ─────────────────────────────── */}
        <div className="mb-12 md:mb-24">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-[10px] uppercase tracking-[0.3em] text-white/30 font-bold mb-5"
          >
            what you get
          </motion.p>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="text-[clamp(2.5rem,6vw,5.5rem)] font-bold leading-[0.9] tracking-tight uppercase text-white"
            >
              more ways<br />
              <span className="text-white/15">to win.</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-white/30 text-base font-light max-w-xs leading-relaxed"
            >
              Six powerful tools built for those who treat their finances seriously.
            </motion.p>
          </div>
        </div>

        {/* ── FEATURE GRID ───────────────────────── */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-white/[0.05]">
          {featureList.map((feat, i) => {
            const Icon = feat.icon;
            return (
              <motion.div
                key={feat.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: i * 0.07 }}
                className="group relative bg-black p-8 lg:p-10 flex flex-col gap-6 overflow-hidden card-hover cursor-default"
              >
                {/* Hover glow behind */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{ background: `radial-gradient(circle at 50% 0%, ${feat.accentColor}08 0%, transparent 70%)` }}
                />

                {/* Tag + Icon row */}
                <div className="flex items-center justify-between">
                  <span
                    className="text-[10px] font-bold tracking-[0.25em] uppercase"
                    style={{ color: feat.accentColor }}
                  >
                    {feat.tag}
                  </span>
                  <div
                    className="w-10 h-10 flex items-center justify-center border transition-all duration-300"
                    style={{
                      borderColor: `${feat.accentColor}20`,
                      backgroundColor: `${feat.accentColor}06`,
                    }}
                  >
                    <Icon className="w-4 h-4" style={{ color: feat.accentColor }} />
                  </div>
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-white uppercase leading-tight tracking-tight">
                  {feat.title}
                </h3>

                {/* Description */}
                <p className="text-white/30 text-sm font-light leading-relaxed flex-1">
                  {feat.description}
                </p>

                {/* Bottom accent line */}
                <div
                  className="h-[1px] w-0 group-hover:w-full transition-all duration-500 ease-out"
                  style={{ backgroundColor: feat.accentColor }}
                />
              </motion.div>
            );
          })}
        </div>

        {/* ── BOTTOM CTA STRIP ───────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-10 md:mt-16 border border-white/[0.06] p-6 md:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left"
        >
          <p className="text-white/40 text-sm font-light">
            All features are free for members. No subscription. No hidden costs.
          </p>
          <button
            onClick={() => alert('Welcome to CRED!')}
            className="shrink-0 px-8 py-3 border border-white/20 text-white/70 text-[11px] font-bold uppercase tracking-[0.2em] hover:border-cred-accentTeal hover:text-cred-accentTeal transition-all duration-200"
          >
            Get started free →
          </button>
        </motion.div>

      </div>
    </section>
  );
};

export default Features;
