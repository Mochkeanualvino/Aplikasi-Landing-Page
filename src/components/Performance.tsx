import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

export default function Performance() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '20%']);

  const stats = [
    { label: 'POWER OUTPUT', value: 830, unit: 'CV', max: 1000, color: 'red' },
    { label: 'MAX TORQUE', value: 740, unit: 'Nm', max: 1000, color: 'blue' },
    { label: 'SPECIFIC POWER', value: 277, unit: 'CV/L', max: 350, color: 'purple' },
    { label: 'WEIGHT/POWER', value: 1.77, unit: 'KG/CV', max: 3, color: 'blue', invert: true },
  ];

  return (
    <section ref={ref} className="relative px-5 pt-20 pb-10 overflow-hidden">
      <motion.div style={{ y: bgY }} className="absolute -top-20 left-0 right-0 h-96 bg-[radial-gradient(ellipse_at_top,rgba(255,31,61,0.08),transparent_60%)]" />

      <div className="relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
          className="mb-8"
        >
          <div className="inline-flex items-center gap-2 mb-2">
            <div className="h-[3px] w-8 bg-[#ff1f3d] rounded-full" />
            <span className="font-tech text-[10px] text-[#ff4d66] tracking-widest">01 / PERFORMANCE</span>
          </div>
          <h2 className="font-display text-5xl text-white leading-[0.9]">
            RACE-BRED<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#4d94ff] to-[#ff4d66]">DNA</span>
          </h2>
          <p className="mt-3 text-sm text-zinc-400 leading-relaxed max-w-sm">
            A 6-cylinder plug-in hybrid powertrain with an all-electric range of 25 km, delivering instant response and visceral emotion.
          </p>
        </motion.div>

        <div className="space-y-4">
          {stats.map((stat, i) => (
            <StatBar key={stat.label} stat={stat} delay={i * 0.1} />
          ))}
        </div>

        {/* RPM Gauge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-10 relative glass rounded-3xl p-6 overflow-hidden"
        >
          <div className="absolute inset-0 carbon-texture opacity-40" />
          <div className="relative flex items-center justify-between">
            <div>
              <div className="font-tech text-[10px] text-zinc-500 tracking-widest mb-1">REDLINE</div>
              <div className="font-display text-5xl text-white leading-none stat-number">8,500</div>
              <div className="font-tech text-[10px] text-[#ff4d66] tracking-widest mt-1">RPM MAX</div>
            </div>
            <RPMGauge />
          </div>
          <div className="relative mt-4 flex gap-1">
            {[...Array(24)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ scaleY: 0 }}
                whileInView={{ scaleY: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.6 + i * 0.03, duration: 0.3 }}
                className={`flex-1 h-6 origin-bottom rounded-sm ${
                  i < 16 ? 'bg-gradient-to-t from-[#1e6fff] to-[#4d94ff]' :
                  i < 20 ? 'bg-gradient-to-t from-purple-500 to-purple-400' :
                  'bg-gradient-to-t from-[#ff1f3d] to-[#ff4d66]'
                }`}
                style={{ height: `${30 + (i / 24) * 70}%` }}
              />
            ))}
          </div>
          <div className="relative mt-2 flex justify-between font-tech text-[8px] text-zinc-500">
            <span>0</span><span>2K</span><span>4K</span><span>6K</span><span className="text-[#ff4d66]">8.5K</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function StatBar({ stat, delay }: { stat: { label: string; value: number; unit: string; max: number; color: string; invert?: boolean }; delay: number }) {
  const percent = stat.invert ? ((stat.max - stat.value) / stat.max) * 100 : (stat.value / stat.max) * 100;
  const colorClass = stat.color === 'red' ? 'from-[#ff1f3d] to-[#ff4d66]' :
    stat.color === 'blue' ? 'from-[#1e6fff] to-[#4d94ff]' :
    'from-purple-500 to-purple-400';
  const textColor = stat.color === 'red' ? 'text-[#ff4d66]' : stat.color === 'blue' ? 'text-[#4d94ff]' : 'text-purple-300';

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, delay }}
      className="glass rounded-2xl p-4"
    >
      <div className="flex items-baseline justify-between mb-2">
        <span className="font-tech text-[10px] text-zinc-400 tracking-widest">{stat.label}</span>
        <div className="flex items-baseline gap-1">
          <span className={`font-display text-3xl ${textColor} leading-none stat-number`}>{stat.value}</span>
          <span className="font-tech text-[10px] text-zinc-500">{stat.unit}</span>
        </div>
      </div>
      <div className="relative h-1.5 bg-white/5 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${percent}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, delay: delay + 0.3, ease: [0.22, 1, 0.36, 1] }}
          className={`absolute inset-y-0 left-0 rounded-full bg-gradient-to-r ${colorClass} shadow-lg`}
          style={{ boxShadow: stat.color === 'red' ? '0 0 20px rgba(255,31,61,0.5)' : stat.color === 'blue' ? '0 0 20px rgba(30,111,255,0.5)' : '0 0 20px rgba(168,85,247,0.5)' }}
        />
      </div>
    </motion.div>
  );
}

function RPMGauge() {
  return (
    <div className="relative w-24 h-24">
      <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
        <circle cx="50" cy="50" r="42" stroke="rgba(255,255,255,0.05)" strokeWidth="6" fill="none" />
        <motion.circle
          cx="50" cy="50" r="42"
          stroke="url(#rpmGrad)" strokeWidth="6" fill="none" strokeLinecap="round"
          strokeDasharray={`${2 * Math.PI * 42}`}
          initial={{ strokeDashoffset: 2 * Math.PI * 42 }}
          whileInView={{ strokeDashoffset: 2 * Math.PI * 42 * 0.15 }}
          viewport={{ once: true }}
          transition={{ duration: 2, ease: 'easeOut' }}
        />
        <defs>
          <linearGradient id="rpmGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1e6fff" />
            <stop offset="50%" stopColor="#8a2be2" />
            <stop offset="100%" stopColor="#ff1f3d" />
          </linearGradient>
        </defs>
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <div className="font-display text-2xl text-white leading-none">V6</div>
        <div className="font-tech text-[7px] text-zinc-500 tracking-widest mt-1">TWIN TURBO</div>
      </div>
    </div>
  );
}
