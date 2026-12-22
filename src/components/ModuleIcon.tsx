import type { ModuleIcon as Kind } from '@/content/site';

const OR = '#f47a1f';
const INK = '#e8e4dd';
const MUTE = '#a7abb5';
const STEEL = '#7fa3c8';
const LINE = '#3a3e47';

/** Line drawings for the module cards (no screenshots). */
export default function ModuleIcon({ kind }: { kind: Kind }) {
  return (
    <svg viewBox="0 0 180 120" aria-hidden="true">
      {kind === 'boq' && (
        <>
          <rect x="40" y="12" width="120" height="96" rx="8" fill="none" stroke={OR} strokeWidth="3" />
          <path d="M58 38h84M58 58h84M58 78h54" stroke={INK} strokeWidth="3" strokeLinecap="round" />
          <circle cx="150" cy="96" r="18" fill={OR} />
          <path d="M142 96h16M150 88v16" stroke="#fff" strokeWidth="3" />
        </>
      )}
      {kind === 'cost' && (
        <>
          <path d="M30 96 L70 70 L104 80 L150 34" fill="none" stroke={OR} strokeWidth="4" strokeLinecap="round" />
          <path d="M30 96 L70 84 L104 76 L150 60" fill="none" stroke={STEEL} strokeWidth="3" strokeDasharray="6 6" />
          <circle cx="150" cy="34" r="7" fill={OR} />
          <path d="M26 108h140" stroke={LINE} strokeWidth="2" />
        </>
      )}
      {kind === 'ipc' && (
        <>
          <rect x="36" y="18" width="80" height="90" rx="6" fill="none" stroke={INK} strokeWidth="3" />
          <path d="M50 40h52M50 58h52M50 76h30" stroke={MUTE} strokeWidth="3" strokeLinecap="round" />
          <circle cx="140" cy="70" r="30" fill="none" stroke={OR} strokeWidth="4" />
          <text x="140" y="79" textAnchor="middle" fontWeight="800" fontSize="26" fill={OR}>
            ₹
          </text>
        </>
      )}
      {kind === 'bill' && (
        <>
          <rect x="30" y="30" width="34" height="70" rx="4" fill={LINE} />
          <rect x="74" y="50" width="34" height="50" rx="4" fill={STEEL} />
          <rect x="118" y="16" width="34" height="84" rx="4" fill={OR} />
          <path d="M24 108h140" stroke={LINE} strokeWidth="2" />
        </>
      )}
      {kind === 'buy' && (
        <>
          <path d="M34 34h18l14 52h72l12-38H60" fill="none" stroke={INK} strokeWidth="3.5" strokeLinejoin="round" />
          <circle cx="76" cy="100" r="7" fill={OR} />
          <circle cx="128" cy="100" r="7" fill={OR} />
          <rect x="84" y="56" width="20" height="16" fill={STEEL} />
          <rect x="108" y="56" width="20" height="16" fill={OR} />
        </>
      )}
      {kind === 'site' && (
        <>
          <path d="M40 104V40h50v64" fill="none" stroke={INK} strokeWidth="3" />
          <path d="M90 104V60h44v44" fill="none" stroke={MUTE} strokeWidth="3" />
          <path d="M30 104h130" stroke={LINE} strokeWidth="2" />
          <path d="M118 24h22M140 24v20" stroke={OR} strokeWidth="4" strokeLinecap="round" />
          <path d="M52 54h26M52 70h26M52 86h26" stroke={OR} strokeWidth="3" />
        </>
      )}
      {kind === 'hr' && (
        <>
          <circle cx="70" cy="46" r="16" fill="none" stroke={INK} strokeWidth="3" />
          <path d="M42 100c4-22 52-22 56 0" fill="none" stroke={INK} strokeWidth="3" />
          <circle cx="128" cy="52" r="13" fill="none" stroke={OR} strokeWidth="3" />
          <path d="M106 100c3-18 42-18 45 0" fill="none" stroke={OR} strokeWidth="3" />
        </>
      )}
      {kind === 'ai' && (
        <>
          <rect x="34" y="22" width="112" height="70" rx="16" fill="none" stroke={OR} strokeWidth="3.5" />
          <path d="M60 92l-6 18 22-18" fill={OR} />
          <circle cx="68" cy="57" r="6" fill={INK} />
          <circle cx="90" cy="57" r="6" fill={INK} />
          <circle cx="112" cy="57" r="6" fill={INK} />
        </>
      )}
    </svg>
  );
}
