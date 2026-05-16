import { motion } from 'framer-motion';

interface BottomNavProps {
  active: string;
  onSelect: (id: string) => void;
}

const items = [
  { id: 'home', label: 'HOME', icon: HomeIcon },
  { id: 'specs', label: 'SPECS', icon: GaugeIcon },
  { id: 'design', label: 'DESIGN', icon: BrushIcon },
  { id: 'book', label: 'BOOK', icon: CalendarIcon },
];

export default function BottomNav({ active, onSelect }: BottomNavProps) {
  return (
    <motion.nav
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 1.2, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="fixed bottom-4 left-1/2 z-50 -translate-x-1/2 w-[min(92vw,420px)]"
    >
      <div className="relative glass-strong rounded-2xl px-2 py-2 shadow-2xl shadow-black/60">
        {/* M-stripe accent */}
        <div className="absolute -top-[1px] left-6 right-6 h-[2px] rounded-full bg-gradient-to-r from-[#1e6fff] via-purple-500 to-[#ff1f3d] opacity-80" />

        <div className="flex items-center justify-between">
          {items.map((item) => {
            const Icon = item.icon;
            const isActive = active === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onSelect(item.id)}
                className="relative flex flex-1 flex-col items-center gap-1 rounded-xl px-2 py-2 transition-all active:scale-95"
              >
                {isActive && (
                  <motion.div
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded-xl bg-gradient-to-br from-[#1e6fff]/25 to-[#ff1f3d]/15 border border-[#1e6fff]/30"
                    transition={{ type: 'spring', stiffness: 300, damping: 28 }}
                  />
                )}
                <div className={`relative z-10 ${isActive ? 'text-[#4d94ff]' : 'text-zinc-400'} transition-colors`}>
                  <Icon />
                </div>
                <span className={`relative z-10 font-tech text-[9px] font-bold tracking-wider transition-colors ${isActive ? 'text-white' : 'text-zinc-500'}`}>
                  {item.label}
                </span>
                {isActive && (
                  <div className="absolute -bottom-1 h-[2px] w-6 rounded-full bg-gradient-to-r from-[#1e6fff] to-[#ff1f3d]" />
                )}
              </button>
            );
          })}
        </div>
      </div>
    </motion.nav>
  );
}

function HomeIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
      <polyline points="9 22 9 12 15 12 15 22" />
    </svg>
  );
}

function GaugeIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 14l4-4" />
      <path d="M3.34 19a10 10 0 1117.32 0" />
    </svg>
  );
}

function BrushIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9.06 11.9l8.07-8.06a2.85 2.85 0 114.03 4.03l-8.06 8.08" />
      <path d="M7.07 14.94c-1.66 0-3 1.35-3 3.02 0 1.33-2.5 1.52-2 2.02 1.08 1.1 2.49 2.02 4 2.02 2.2 0 4-1.8 4-4.04a3.01 3.01 0 00-3-3.02z" />
    </svg>
  );
}

function CalendarIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="4" width="18" height="18" rx="2" />
      <line x1="16" y1="2" x2="16" y2="6" />
      <line x1="8" y1="2" x2="8" y2="6" />
      <line x1="3" y1="10" x2="21" y2="10" />
    </svg>
  );
}
