import { motion } from 'framer-motion';

export default function Design() {
  const features = [
    {
      tag: 'AERODYNAMICS',
      title: 'Tea Tray',
      description: 'Front underbody vortex generator inspired by F1 — produces 360 kg of downforce at 250 km/h.',
      icon: '🌬️',
      accent: 'blue',
    },
    {
      tag: 'POWERTRAIN',
      title: 'MGU-K Hybrid',
      description: '122 kW electric motor derived from Formula 1. Integrated directly with the V6 crankshaft.',
      icon: '⚡',
      accent: 'red',
    },
    {
      tag: 'INTERIOR',
      title: 'Cockpit HMI',
      description: 'Full digital instrument cluster with capacitive touch controls on the steering wheel.',
      icon: '🎯',
      accent: 'purple',
    },
  ];

  return (
    <section className="relative px-5 pt-16 pb-20">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.8 }}
        className="mb-8"
      >
        <div className="inline-flex items-center gap-2 mb-2">
          <div className="h-[3px] w-8 bg-[#1e6fff] rounded-full" />
          <span className="font-tech text-[10px] text-[#4d94ff] tracking-widest">02 / DESIGN</span>
        </div>
        <h2 className="font-display text-5xl text-white leading-[0.9]">
          SCULPTED<br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#4d94ff] via-white to-[#ff4d66]">BY AIR</span>
        </h2>
      </motion.div>

      <div className="space-y-3">
        {features.map((f, i) => {
          const borderColor = f.accent === 'blue' ? 'border-[#1e6fff]/30' : f.accent === 'red' ? 'border-[#ff1f3d]/30' : 'border-purple-500/30';
          const tagColor = f.accent === 'blue' ? 'text-[#4d94ff]' : f.accent === 'red' ? 'text-[#ff4d66]' : 'text-purple-300';
          const glowColor = f.accent === 'blue' ? 'rgba(30,111,255,0.15)' : f.accent === 'red' ? 'rgba(255,31,61,0.15)' : 'rgba(168,85,247,0.15)';

          return (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              whileTap={{ scale: 0.98 }}
              className={`relative glass rounded-2xl p-5 border ${borderColor} overflow-hidden group`}
            >
              <div
                className="absolute -right-10 -top-10 w-40 h-40 rounded-full blur-3xl transition-opacity group-hover:opacity-100 opacity-60"
                style={{ background: `radial-gradient(circle, ${glowColor}, transparent)` }}
              />
              <div className="relative flex items-start gap-4">
                <div className="shrink-0 flex h-14 w-14 items-center justify-center rounded-2xl glass-strong text-2xl">
                  {f.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <div className={`font-tech text-[9px] ${tagColor} tracking-widest mb-1`}>{f.tag}</div>
                  <h3 className="font-display text-2xl text-white leading-none mb-2">{f.title}</h3>
                  <p className="text-xs text-zinc-400 leading-relaxed">{f.description}</p>
                </div>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-zinc-600 shrink-0 mt-1">
                  <polyline points="9 18 15 12 9 6" />
                </svg>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Configurator CTA */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="mt-8 relative overflow-hidden rounded-3xl"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-[#1e6fff]/20 via-[#8a2be2]/10 to-[#ff1f3d]/20" />
        <div className="absolute inset-0 carbon-texture opacity-60" />
        <div className="relative p-6 glass-strong border border-white/10 rounded-3xl">
          <div className="flex items-center gap-2 mb-3">
            <div className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span className="font-tech text-[10px] text-emerald-400 tracking-widest">ONLINE CONFIGURATOR</span>
          </div>
          <h3 className="font-display text-3xl text-white leading-none mb-2">BUILD YOURS</h3>
          <p className="text-xs text-zinc-400 mb-5 leading-relaxed">
            Choose from 16 exterior colors, 8 interior trims, and carbon-fiber options. Starting from <span className="text-white font-semibold">€320,000</span>.
          </p>
          <button className="w-full relative group overflow-hidden rounded-xl py-3.5 bg-gradient-to-r from-[#1e6fff] via-[#4d5eff] to-[#ff1f3d] active:scale-[0.98] transition-transform">
            <span className="relative font-tech text-xs font-bold text-white tracking-widest">CONFIGURE NOW →</span>
          </button>
        </div>
      </motion.div>
    </section>
  );
}
