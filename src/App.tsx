import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Hero from './components/Hero';
import Performance from './components/Performance';
import Design from './components/Design';
import BottomNav from './components/BottomNav';

export default function App() {
  const [activeNav, setActiveNav] = useState('home');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 1800);
    return () => clearTimeout(t);
  }, []);

  const handleNavSelect = (id: string) => {
    setActiveNav(id);
    const targets: Record<string, string> = {
      home: 'top',
      specs: 'performance',
      design: 'design',
      book: 'cta',
    };
    const el = document.getElementById(targets[id]);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
    else window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-[#0a0a0b] text-white">
      {/* Splash screen */}
      <AnimatePresence>
        {loading && (
          <motion.div
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
            className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#0a0a0b]"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.6 }}
              className="flex flex-col items-center"
            >
              <div className="relative h-20 w-20 mb-6">
                <div className="absolute inset-0 rounded-full bg-gradient-to-br from-[#ff1f3d] via-[#8a0010] to-black blue-glow" />
                <div className="absolute inset-1 rounded-full bg-gradient-to-br from-[#ff1f3d] to-[#8a0010] flex items-center justify-center">
                  <span className="font-display text-white text-4xl leading-none">F</span>
                </div>
              </div>
              <div className="font-display text-3xl text-white tracking-widest mb-1">FERRARI</div>
              <div className="font-tech text-[10px] text-zinc-500 tracking-[0.3em]">MARANELLO • ITALIA</div>
              <div className="mt-8 h-[2px] w-40 bg-white/5 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: '100%' }}
                  transition={{ duration: 1.6, ease: 'easeInOut' }}
                  className="h-full bg-gradient-to-r from-[#1e6fff] via-purple-500 to-[#ff1f3d]"
                />
              </div>
              <div className="mt-3 font-tech text-[9px] text-zinc-600 tracking-widest">INITIALIZING 296 GTB</div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main content */}
      <div id="top">
        <Hero />
      </div>

      <div id="performance">
        <Performance />
      </div>

      <div id="design">
        <Design />
      </div>

      {/* Footer / CTA */}
      <section id="cta" className="relative px-5 pb-40 pt-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative overflow-hidden rounded-3xl p-8 glass border border-white/10"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-[#1e6fff]/10 via-transparent to-[#ff1f3d]/10" />
          <div className="relative text-center">
            <div className="inline-flex items-center gap-2 mb-3">
              <div className="h-[3px] w-6 bg-[#1e6fff] rounded-full" />
              <span className="font-tech text-[10px] text-[#4d94ff] tracking-widest">EXPERIENCE</span>
              <div className="h-[3px] w-6 bg-[#ff1f3d] rounded-full" />
            </div>
            <h2 className="font-display text-4xl text-white leading-none mb-3">
              BOOK A<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#4d94ff] to-[#ff4d66]">TEST DRIVE</span>
            </h2>
            <p className="text-xs text-zinc-400 mb-6 max-w-xs mx-auto leading-relaxed">
              Visit your nearest Ferrari dealer and feel the roar of the V6 hybrid beast in person.
            </p>
            <div className="flex gap-2">
              <button className="flex-1 glass-strong rounded-xl py-3 font-tech text-xs font-bold text-white tracking-widest active:scale-95 transition-transform border border-white/10">
                DEALERS
              </button>
              <button className="flex-1 rounded-xl py-3 font-tech text-xs font-bold text-white tracking-widest bg-gradient-to-r from-[#1e6fff] to-[#ff1f3d] active:scale-95 transition-transform shadow-lg shadow-[#1e6fff]/30">
                RESERVE
              </button>
            </div>
          </div>
        </motion.div>

        <div className="mt-10 text-center">
          <div className="font-display text-sm text-zinc-600 tracking-widest">FERRARI • 296 GTB</div>
          <div className="mt-1 font-tech text-[9px] text-zinc-700 tracking-widest">© 2026 — CONCEPT INTERFACE</div>
        </div>
      </section>

      <BottomNav active={activeNav} onSelect={handleNavSelect} />
    </div>
  );
}
