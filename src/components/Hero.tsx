import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { useRef, useState } from 'react';
import { hotspots, type HotspotData } from '../data/hotspots';

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<HotspotData | null>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });

  // Car moves forward (scale + translate) as user scrolls
  const carX = useTransform(scrollYProgress, [0, 1], ['0%', '-30%']);
  const carScale = useTransform(scrollYProgress, [0, 0.5, 1], [1, 1.15, 1.4]);
  const carY = useTransform(scrollYProgress, [0, 1], ['0%', '-10%']);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8, 1], [1, 0.6, 0]);
  const titleY = useTransform(scrollYProgress, [0, 1], ['0%', '80%']);
  const speedLineOpacity = useTransform(scrollYProgress, [0, 0.3, 0.6], [0, 0.8, 0]);

  return (
    <section ref={ref} className="relative h-[200vh]">
      <div className="sticky top-0 h-screen overflow-hidden">
        {/* Background layers */}
        <div className="absolute inset-0 grid-bg opacity-50" />

        {/* Radial glow behind car */}
        <motion.div
          style={{ opacity: heroOpacity }}
          className="absolute inset-0"
        >
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-[radial-gradient(circle,rgba(30,111,255,0.18),transparent_60%)] blur-3xl" />
          <div className="absolute right-0 top-1/3 w-[400px] h-[400px] rounded-full bg-[radial-gradient(circle,rgba(255,31,61,0.12),transparent_60%)] blur-3xl" />
        </motion.div>

        {/* Top bar */}
        <motion.header
          initial={{ y: -40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="absolute top-0 left-0 right-0 z-30 flex items-center justify-between px-5 pt-4"
        >
          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-[#ff1f3d] to-[#8a0010] shadow-lg shadow-red-900/50">
              <span className="font-display text-white text-lg leading-none">F</span>
            </div>
            <div className="leading-tight">
              <div className="font-tech text-[9px] text-zinc-500">MARANELLO</div>
              <div className="font-display text-sm text-white tracking-wider">FERRARI</div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-1 px-3 py-1.5 rounded-full glass text-[10px] font-tech text-zinc-300">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
              LIVE CONFIGURATOR
            </div>
            <button className="glass h-9 w-9 rounded-full flex items-center justify-center text-white active:scale-90 transition-transform">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </svg>
            </button>
          </div>
        </motion.header>

        {/* Speed lines - appear during scroll */}
        <motion.div style={{ opacity: speedLineOpacity }} className="absolute inset-0 pointer-events-none z-10">
          {[...Array(6)].map((_, i) => (
            <div
              key={i}
              className="absolute h-[1px] bg-gradient-to-r from-transparent via-[#4d94ff] to-transparent speed-line"
              style={{
                top: `${20 + i * 10}%`,
                width: `${40 + i * 8}%`,
                animationDelay: `${i * 0.3}s`,
              }}
            />
          ))}
        </motion.div>

        {/* Title block */}
        <motion.div
          style={{ y: titleY, opacity: heroOpacity }}
          className="absolute left-5 right-5 top-[18%] z-20"
        >
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="inline-flex items-center gap-2 mb-3"
          >
            <div className="flex h-[3px] w-10 rounded-full bg-gradient-to-r from-[#1e6fff] via-purple-500 to-[#ff1f3d]" />
            <span className="font-tech text-[10px] text-zinc-400 tracking-widest">MODEL 2026 • BERLINETTA</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-[72px] leading-[0.85] text-white sm:text-[96px]"
          >
            296
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#4d94ff] via-white to-[#ff4d66]">
              GTB
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9, duration: 0.8 }}
            className="mt-3 text-sm text-zinc-400 max-w-[240px] leading-relaxed"
          >
            The fun to drive <span className="text-white font-semibold">V6 hybrid</span> that redefines the concept of performance.
          </motion.p>
        </motion.div>

        {/* The Car - parallax */}
        <motion.div
          style={{ x: carX, y: carY, scale: carScale }}
          className="absolute left-1/2 top-[42%] -translate-x-1/2 -translate-y-1/2 w-[120%] sm:w-[90%] max-w-[900px] z-20"
        >
          {/* Car shadow */}
          <div className="absolute left-1/2 bottom-[8%] -translate-x-1/2 w-[85%] h-10 rounded-[50%] bg-black blur-2xl opacity-60" />

          {/* Cinematic entrance */}
          <motion.div
            initial={{ opacity: 0, x: 200, scale: 0.85 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ delay: 0.6, duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <img
              src="/images/ferrari-296-gtb.png"
              alt="Ferrari 296 GTB"
              className="w-full h-auto drop-shadow-[0_30px_50px_rgba(0,0,0,0.8)]"
              draggable={false}
            />

            {/* Hotspots */}
            {hotspots.map((h, idx) => (
              <motion.button
                key={h.id}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.6 + idx * 0.15, type: 'spring', stiffness: 200 }}
                onClick={() => setActive(h)}
                className="absolute group"
                style={{ left: `${h.x}%`, top: `${h.y}%`, transform: 'translate(-50%, -50%)' }}
              >
                <span className="relative flex h-5 w-5 items-center justify-center">
                  <span className={`absolute inset-0 rounded-full ${
                    h.color === 'blue' ? 'bg-[#1e6fff]' : h.color === 'red' ? 'bg-[#ff1f3d]' : 'bg-purple-500'
                  } hotspot-pulse`} />
                  <span className={`relative h-2.5 w-2.5 rounded-full border-2 border-white ${
                    h.color === 'blue' ? 'bg-[#1e6fff]' : h.color === 'red' ? 'bg-[#ff1f3d]' : 'bg-purple-500'
                  } shadow-lg`} />
                </span>
              </motion.button>
            ))}
          </motion.div>
        </motion.div>

        {/* Quick stat chips at bottom */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.2, duration: 0.8 }}
          className="absolute left-0 right-0 bottom-[110px] z-20 px-5"
        >
          <div className="flex gap-2 overflow-x-auto no-scrollbar">
            <StatChip label="0-100" value="2.9s" accent="blue" />
            <StatChip label="TOP SPEED" value="330" unit="km/h" accent="red" />
            <StatChip label="POWER" value="830" unit="cv" accent="purple" />
            <StatChip label="TORQUE" value="740" unit="Nm" accent="blue" />
          </div>
        </motion.div>

        {/* Scroll hint */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.5 }}
          className="absolute bottom-[80px] left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-1"
        >
          <span className="font-tech text-[9px] text-zinc-500 tracking-widest">SCROLL TO DRIVE</span>
          <div className="h-6 w-[1px] bg-gradient-to-b from-[#1e6fff] to-transparent" />
        </motion.div>

        {/* Hotspot detail modal */}
        <AnimatePresence>
          {active && <HotspotModal data={active} onClose={() => setActive(null)} />}
        </AnimatePresence>
      </div>
    </section>
  );
}

function StatChip({ label, value, unit, accent }: { label: string; value: string; unit?: string; accent: 'blue' | 'red' | 'purple' }) {
  const color = accent === 'blue' ? 'from-[#1e6fff]/20 to-transparent border-[#1e6fff]/30 text-[#4d94ff]'
    : accent === 'red' ? 'from-[#ff1f3d]/20 to-transparent border-[#ff1f3d]/30 text-[#ff4d66]'
    : 'from-purple-500/20 to-transparent border-purple-500/30 text-purple-300';
  return (
    <div className={`shrink-0 flex items-center gap-2 px-3 py-2 rounded-xl glass border ${color} bg-gradient-to-br`}>
      <div className="text-left">
        <div className="font-tech text-[8px] text-zinc-400 tracking-widest">{label}</div>
        <div className="flex items-baseline gap-0.5">
          <span className="font-display text-xl text-white leading-none stat-number">{value}</span>
          {unit && <span className="font-tech text-[9px] text-zinc-400">{unit}</span>}
        </div>
      </div>
    </div>
  );
}

function HotspotModal({ data, onClose }: { data: HotspotData; onClose: () => void }) {
  const accentBg = data.color === 'blue' ? 'from-[#1e6fff]/15' : data.color === 'red' ? 'from-[#ff1f3d]/15' : 'from-purple-500/15';
  const accentBorder = data.color === 'blue' ? 'border-[#1e6fff]/40' : data.color === 'red' ? 'border-[#ff1f3d]/40' : 'border-purple-500/40';
  const accentText = data.color === 'blue' ? 'text-[#4d94ff]' : data.color === 'red' ? 'text-[#ff4d66]' : 'text-purple-300';

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="absolute inset-0 z-40 flex items-end justify-center p-4 bg-black/40 backdrop-blur-sm"
    >
      <motion.div
        initial={{ y: 60, opacity: 0, scale: 0.95 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        exit={{ y: 60, opacity: 0, scale: 0.95 }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        onClick={(e) => e.stopPropagation()}
        className={`relative w-full glass-strong rounded-3xl p-5 border ${accentBorder} bg-gradient-to-br ${accentBg} to-transparent shadow-2xl`}
      >
        <div className="flex items-start justify-between mb-3">
          <div>
            <div className={`font-tech text-[10px] ${accentText} tracking-widest mb-1`}>{data.subtitle}</div>
            <h3 className="font-display text-2xl text-white">{data.title}</h3>
          </div>
          <button
            onClick={onClose}
            className="h-8 w-8 rounded-full glass flex items-center justify-center text-white active:scale-90 transition-transform"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        <div className={`font-display text-6xl leading-none ${accentText} mb-3 stat-number`}>{data.value}</div>
        <p className="text-sm text-zinc-300 leading-relaxed">{data.description}</p>

        <div className="mt-4 pt-4 border-t border-white/5 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className={`h-1.5 w-1.5 rounded-full ${data.color === 'blue' ? 'bg-[#1e6fff]' : data.color === 'red' ? 'bg-[#ff1f3d]' : 'bg-purple-500'} animate-pulse`} />
            <span className="font-tech text-[9px] text-zinc-500 tracking-widest">ACTIVE SPEC</span>
          </div>
          <button className={`font-tech text-[10px] tracking-widest ${accentText} font-bold`}>
            EXPLORE →
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}
