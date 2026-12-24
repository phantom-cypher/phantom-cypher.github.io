import React, { useEffect, useState, useCallback } from 'react';
import { Terminal, ShieldCheck, FastForward } from 'lucide-react';

const BOOT_STORAGE_KEY = 'devcypher_booted';

const BOOT_LINES = [
  'mounting /dev/cypher-core ... [OK]',
  'verifying phantom-cypher repositories ... [6 READY]',
  'loading security & SEO telemetry ... [OK]',
  'initializing interface ...'
];

/**
 * Lightweight, skippable terminal boot splash shown once per browser session.
 * Automatically skipped for prefers-reduced-motion users and repeat visits.
 */
export default function BootSplash() {
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return false;
    try {
      return !window.sessionStorage.getItem(BOOT_STORAGE_KEY);
    } catch {
      return false;
    }
  });
  const [progress, setProgress] = useState(12);
  const [lineIndex, setLineIndex] = useState(0);

  const dismiss = useCallback(() => {
    try {
      window.sessionStorage.setItem(BOOT_STORAGE_KEY, '1');
    } catch {
      // Ignore storage errors in restricted browsing contexts
    }
    setVisible(false);
  }, []);

  useEffect(() => {
    if (!visible) return undefined;

    const lineTimer = window.setInterval(() => {
      setLineIndex((prev) => Math.min(prev + 1, BOOT_LINES.length - 1));
    }, 280);

    const progressTimer = window.setInterval(() => {
      setProgress((prev) => Math.min(prev + 16, 100));
    }, 180);

    const doneTimer = window.setTimeout(dismiss, 1350);

    const handleKeyDown = (e) => {
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
        dismiss();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.clearInterval(lineTimer);
      window.clearInterval(progressTimer);
      window.clearTimeout(doneTimer);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [visible, dismiss]);

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-label="DEV CYPHER initialization splash"
      onClick={dismiss}
      className="fixed inset-0 z-50 bg-[#05070f]/98 backdrop-blur-md flex items-center justify-center p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md rounded-2xl bg-[#080d1a] border border-cyan-500/30 shadow-[0_0_50px_rgba(0,242,254,0.15)] overflow-hidden"
      >
        <div className="bg-[#05070f] px-4 py-3 border-b border-[#162340] flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs font-mono text-cyan-400">
            <Terminal className="w-4 h-4" />
            <span>DEV CYPHER // BOOT</span>
          </div>
          <button
            type="button"
            onClick={dismiss}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-cyan-500/15 border border-cyan-400/40 text-cyan-300 hover:bg-cyan-500 hover:text-slate-950 text-[11px] font-mono font-semibold transition-colors"
          >
            <span>Skip</span>
            <FastForward className="w-3 h-3" />
          </button>
        </div>

        <div className="p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xl font-display font-extrabold text-white tracking-tight">
                DEV <span className="text-gradient-cyan">CYPHER</span>
              </p>
              <p className="text-xs font-mono text-slate-400">Bright Bentum Eshun</p>
            </div>
            <ShieldCheck className="w-7 h-7 text-cyan-400" />
          </div>

          <div className="space-y-1.5 font-mono text-xs min-h-[76px]">
            {BOOT_LINES.slice(0, lineIndex + 1).map((line, idx) => (
              <p
                key={line}
                className={idx === lineIndex ? 'text-cyan-300' : 'text-slate-400'}
              >
                <span className="text-teal-400 mr-1.5">&gt;</span>
                {line}
              </p>
            ))}
          </div>

          <div className="space-y-1.5">
            <div className="flex justify-between text-[11px] font-mono text-slate-400">
              <span>Loading interface</span>
              <span className="text-cyan-400">{progress}%</span>
            </div>
            <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-cyan-400 to-teal-400 transition-all duration-150"
                style={{ width: `${progress}%` }}
              />
            </div>
            <p className="text-[10px] font-mono text-slate-500 text-right">
              Click anywhere or press Esc to skip
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
