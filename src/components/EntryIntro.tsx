import { useEffect, useState } from 'react';
import { BRAND, IMAGES } from '../data/siteData';

const INTRO_SESSION_KEY = 'rgm_entry_intro_seen';

export function EntryIntro() {
  const [phase, setPhase] = useState<'visible' | 'leaving' | 'done'>(() => {
    if (typeof window === 'undefined') return 'done';
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return 'done';
    try {
      if (window.sessionStorage.getItem(INTRO_SESSION_KEY)) return 'done';
    } catch {
      // Ignore storage access errors
    }
    return 'visible';
  });

  useEffect(() => {
    if (phase !== 'visible') return;
    try {
      window.sessionStorage.setItem(INTRO_SESSION_KEY, '1');
    } catch {
      // Ignore storage access errors
    }

    const leaveTimer = window.setTimeout(() => {
      setPhase('leaving');
    }, 1050);

    const doneTimer = window.setTimeout(() => {
      setPhase('done');
    }, 1650);

    return () => {
      window.clearTimeout(leaveTimer);
      window.clearTimeout(doneTimer);
    };
  }, [phase]);

  if (phase === 'done') return null;

  const dismiss = () => {
    setPhase('leaving');
    window.setTimeout(() => setPhase('done'), 520);
  };

  return (
    <div
      onClick={dismiss}
      role="presentation"
      className={`fixed inset-0 z-[100] bg-[#0A0A0A] flex flex-col items-center justify-center px-6 cursor-pointer transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        phase === 'leaving'
          ? 'opacity-0 -translate-y-6 pointer-events-none'
          : 'opacity-100 translate-y-0'
      }`}
    >
      {/* Subtle radial spice glow behind emblem */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(245,130,32,0.16)_0%,rgba(10,10,10,0)_56%)]"
        aria-hidden="true"
      />

      <div className="relative flex flex-col items-center text-center">
        <div className="w-24 h-24 sm:w-28 sm:h-28 mb-6 overflow-hidden border border-white/10 bg-[#0A0A0A] animate-intro-crest">
          <img
            src={IMAGES.crest}
            alt="Rich Grinding Mill"
            referrerPolicy="no-referrer"
            className="w-full h-full object-contain"
          />
        </div>

        <p className="font-display font-extrabold text-3xl sm:text-4xl tracking-[-0.02em] uppercase text-[#F58220] animate-intro-text">
          RICH <span className="text-outline-orange">LANKA</span>
        </p>

        <p className="mt-2 font-mono text-[10px] sm:text-[11px] tracking-[0.26em] uppercase text-neutral-400 animate-intro-sub">
          {BRAND.subName} · {BRAND.est}
        </p>

        <div className="mt-6 w-44 h-[2px] bg-white/10 overflow-hidden rounded-full">
          <div className="h-full bg-[#D3FF33] origin-left animate-intro-bar" />
        </div>
      </div>
    </div>
  );
}
