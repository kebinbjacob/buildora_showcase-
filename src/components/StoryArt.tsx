'use client';

import { motion, useReducedMotion } from 'framer-motion';
import type { ChapterArt } from '@/content/site';

const OR = '#f47a1f';
const INK = '#f3f1ec';
const MUTE = '#a7abb5';
const CARD = '#262932';
const LINE = '#3a3e47';
const OK = '#7bc59a';
const BAD = '#ff7a6b';

const pop = (d = 0) => ({ initial: { opacity: 0, scale: 0.6 }, animate: { opacity: 1, scale: 1 }, transition: { type: 'spring' as const, stiffness: 220, damping: 16, delay: d } });
const rise = (d = 0) => ({ initial: { opacity: 0, y: 18 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.6, delay: d, ease: [0.22, 1, 0.36, 1] as const } });
const draw = (d = 0, dur = 1) => ({ initial: { pathLength: 0 }, animate: { pathLength: 1 }, transition: { duration: dur, delay: d, ease: 'easeInOut' as const } });

function Phone({ children }: { children: React.ReactNode }) {
  return (
    <g>
      <rect x="120" y="40" width="160" height="320" rx="26" fill="#15171c" stroke={LINE} strokeWidth="3" />
      <rect x="132" y="62" width="136" height="276" rx="12" fill="#1d2027" />
      <rect x="178" y="48" width="44" height="6" rx="3" fill={LINE} />
      {children}
    </g>
  );
}

function Offline({ loop }: { loop: boolean }) {
  return (
    <>
      <Phone>
        <g transform="translate(144 76)">
          {[0, 1, 2, 3].map((i) => (
            <rect key={i} x={i * 9} y={14 - i * 4} width="6" height={4 + i * 4} rx="1" fill={MUTE} opacity="0.4" />
          ))}
          <path d="M44 2l10 10M54 2L44 12" stroke={BAD} strokeWidth="2.5" />
          <text x="66" y="12" fill={MUTE} fontSize="11">No signal</text>
        </g>
        {['Slab pour: 4th floor', 'Attendance: 42', 'Cement in: 120 bags'].map((t, i) => (
          <motion.g key={t} {...rise(0.2 + i * 0.15)}>
            <rect x="142" y={110 + i * 56} width="116" height="44" rx="8" fill={CARD} />
            <text x="152" y={130 + i * 56} fill={INK} fontSize="10.5">{t}</text>
            <circle cx="246" cy={124 + i * 56} r="5" fill={OR} />
            <text x="152" y={145 + i * 56} fill={MUTE} fontSize="9">Saved on phone</text>
          </motion.g>
        ))}
      </Phone>
      <motion.g {...pop(0.6)}>
        <path d="M312 120a22 22 0 0 1 42-6 18 18 0 0 1 4 36h-46a16 16 0 0 1 0-30z" fill={CARD} stroke={OR} strokeWidth="2.5" />
        <text x="334" y="168" textAnchor="middle" fill={MUTE} fontSize="10">syncs later</text>
      </motion.g>
      {loop &&
        [0, 1, 2].map((i) => (
          <motion.circle key={i} r="4" fill={OR} initial={{ cx: 270, cy: 180, opacity: 0 }} animate={{ cx: [270, 300, 330], cy: [180, 160, 140], opacity: [0, 1, 0] }} transition={{ duration: 1.6, repeat: Infinity, delay: 1 + i * 0.5 }} />
        ))}
    </>
  );
}

function Voice({ loop }: { loop: boolean }) {
  const bars = [10, 22, 14, 30, 18, 26, 12, 24, 16, 28, 10, 20];
  return (
    <>
      <motion.g {...rise(0.1)}>
        <rect x="50" y="56" width="220" height="64" rx="20" fill="#1f3a2c" />
        <circle cx="80" cy="88" r="14" fill={OK} />
        <path d="M76 81v14l11-7z" fill="#1f3a2c" />
        {bars.map((h, i) => (
          <motion.rect key={i} x={104 + i * 12} y={88 - h / 2} width="6" height={h} rx="3" fill={OK} animate={loop ? { scaleY: [1, 0.4, 1] } : {}} transition={{ duration: 0.9, repeat: Infinity, delay: i * 0.07 }} style={{ transformOrigin: `${107 + i * 12}px 88px` }} />
        ))}
        <text x="60" y="140" fill={MUTE} fontSize="11">Voice note · Malayalam · 0:42</text>
      </motion.g>
      <motion.path d="M200 160v40" stroke={OR} strokeWidth="3" strokeDasharray="4 6" {...draw(0.5, 0.6)} />
      <motion.path d="M190 192l10 12 10-12" fill="none" stroke={OR} strokeWidth="3" {...draw(0.9, 0.3)} />
      <motion.g {...rise(1)}>
        <rect x="90" y="220" width="250" height="140" rx="16" fill={CARD} stroke={LINE} />
        <text x="110" y="250" fill={INK} fontSize="14" fontWeight="700">Daily site report</text>
        {[['Work', 'Slab casting, 4th floor, 60%'], ['Labour', '42 on site'], ['Material', 'Cement 120 bags received'], ['Issue', 'Crane idle 2 hrs']].map(([k, v], i) => (
          <g key={k}>
            <text x="110" y={278 + i * 20} fill={MUTE} fontSize="11">{k}</text>
            <text x="175" y={278 + i * 20} fill={INK} fontSize="11">{v}</text>
          </g>
        ))}
      </motion.g>
    </>
  );
}

function Muster() {
  const people = [
    { x: 170, y: 170, ok: true },
    { x: 215, y: 150, ok: true },
    { x: 240, y: 205, ok: true },
    { x: 185, y: 235, ok: true },
    { x: 335, y: 95, ok: false },
  ];
  return (
    <>
      <rect x="30" y="30" width="340" height="340" rx="24" fill="#1d2027" />
      {Array.from({ length: 8 }, (_, i) => (
        <path key={i} d={`M30 ${70 + i * 40}H370M${70 + i * 40} 30V370`} stroke="#23262e" />
      ))}
      <motion.circle cx="205" cy="195" r="110" fill="rgba(244,122,31,0.08)" stroke={OR} strokeWidth="2.5" strokeDasharray="8 8" {...draw(0.1, 1.2)} />
      <rect x="180" y="170" width="50" height="50" fill="#3a3e47" />
      <text x="205" y="320" textAnchor="middle" fill={OR} fontSize="11">site fence</text>
      {people.map((p, i) => (
        <motion.g key={i} {...pop(0.6 + i * 0.15)}>
          <path d={`M${p.x} ${p.y + 18}c-10-14-14-20-14-27a14 14 0 0 1 28 0c0 7-4 13-14 27z`} fill={p.ok ? OK : BAD} />
          <circle cx={p.x} cy={p.y - 9} r="5" fill="#1d2027" />
        </motion.g>
      ))}
      <motion.g {...rise(1.5)}>
        <rect x="250" y="300" width="110" height="52" rx="10" fill={CARD} stroke={LINE} />
        <text x="262" y="322" fill={INK} fontSize="12" fontWeight="700">4 checked in</text>
        <text x="262" y="340" fill={BAD} fontSize="11">1 outside fence</text>
      </motion.g>
    </>
  );
}

function Leak({ loop }: { loop: boolean }) {
  return (
    <>
      <text x="60" y="60" fill={MUTE} fontSize="12">Cement, bags this week</text>
      <rect x="60" y="340" width="280" height="2" fill={LINE} />
      <motion.rect x="90" width="80" rx="8" fill="#6f93b8" initial={{ y: 340, height: 0 }} animate={{ y: 170, height: 170 }} transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }} />
      <motion.rect x="230" width="80" rx="8" fill={OR} initial={{ y: 340, height: 0 }} animate={{ y: 110, height: 230 }} transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }} />
      <text x="130" y="362" textAnchor="middle" fill={INK} fontSize="12">BOQ norm</text>
      <text x="270" y="362" textAnchor="middle" fill={INK} fontSize="12">Issued</text>
      <text x="130" y="160" textAnchor="middle" fill={INK} fontSize="15" fontWeight="700">340</text>
      <text x="270" y="100" textAnchor="middle" fill={INK} fontSize="15" fontWeight="700">460</text>
      <motion.path d="M190 170H330" stroke={BAD} strokeWidth="2" strokeDasharray="5 5" {...draw(1, 0.6)} />
      <motion.g {...pop(1.3)}>
        <motion.circle cx="205" cy="140" r="24" fill="rgba(255,122,107,0.15)" animate={loop ? { r: [24, 32, 24] } : {}} transition={{ duration: 1.6, repeat: Infinity }} />
        <circle cx="205" cy="140" r="16" fill={BAD} />
        <text x="205" y="146" textAnchor="middle" fill="#1d2027" fontSize="18" fontWeight="800">!</text>
      </motion.g>
      <motion.text x="60" y="88" fill={BAD} fontSize="13" fontWeight="700" {...rise(1.4)}>
        120 bags over the norm
      </motion.text>
    </>
  );
}

function MBook() {
  const rows = [['Column C4', '0.45 × 0.30 × 3.20', '0.43 m³'], ['Column C5', '0.45 × 0.30 × 3.20', '0.43 m³'], ['Beam B12', '4.80 × 0.23 × 0.45', '0.50 m³']];
  return (
    <>
      <motion.g {...rise(0)}>
        <rect x="50" y="50" width="300" height="300" rx="16" fill="#f4efe7" />
        <text x="72" y="84" fill="#17181c" fontSize="15" fontWeight="700">Measurement book</text>
        <text x="72" y="104" fill="#565a63" fontSize="11">RA bill 7 · Tower A</text>
        {rows.map((r, i) => (
          <motion.g key={r[0]} {...rise(0.25 + i * 0.15)}>
            <rect x="72" y={122 + i * 46} width="40" height="34" rx="4" fill="#9fb6cf" />
            <path d={`M78 ${150 + i * 46}l10-12 8 8 6-6 8 10z`} fill="#6f93b8" />
            <text x="122" y={136 + i * 46} fill="#17181c" fontSize="11" fontWeight="700">{r[0]}</text>
            <text x="122" y={151 + i * 46} fill="#565a63" fontSize="10">{r[1]}</text>
            <text x="328" y={143 + i * 46} textAnchor="end" fill="#17181c" fontSize="12" fontWeight="700">{r[2]}</text>
          </motion.g>
        ))}
      </motion.g>
      <motion.g initial={{ opacity: 0, scale: 2, rotate: -30 }} animate={{ opacity: 1, scale: 1, rotate: -12 }} transition={{ type: 'spring', stiffness: 260, damping: 14, delay: 1 }} style={{ transformOrigin: '270px 300px' }}>
        <rect x="200" y="280" width="140" height="44" rx="8" fill="none" stroke="#2f9e62" strokeWidth="3" />
        <text x="270" y="308" textAnchor="middle" fill="#2f9e62" fontSize="16" fontWeight="800" letterSpacing="2">CERTIFIED</text>
      </motion.g>
    </>
  );
}

function Forecast() {
  return (
    <>
      <motion.g {...pop(0)}>
        <circle cx="330" cy="70" r="24" fill="#f6e7c8" />
        <circle cx="342" cy="62" r="22" fill="#291d12" />
      </motion.g>
      <Phone>
        <text x="200" y="108" textAnchor="middle" fill={INK} fontSize="30" fontWeight="300">7:30</text>
        <text x="200" y="126" textAnchor="middle" fill={MUTE} fontSize="10">Evening</text>
        <motion.g {...rise(0.4)}>
          <rect x="140" y="146" width="120" height="150" rx="12" fill={CARD} />
          <text x="150" y="166" fill={OR} fontSize="10" fontWeight="700">Buildora · Tower A</text>
          <text x="150" y="192" fill={MUTE} fontSize="9">Margin today</text>
          <text x="150" y="210" fill={INK} fontSize="18" fontWeight="700">14.2%</text>
          <text x="150" y="232" fill={MUTE} fontSize="9">Cost to complete</text>
          <text x="150" y="248" fill={INK} fontSize="13" fontWeight="700">₹2.1 Cr</text>
          <text x="150" y="272" fill={BAD} fontSize="9">Steel up ₹1.6 L today</text>
        </motion.g>
      </Phone>
    </>
  );
}

export default function StoryArt({ art }: { art: ChapterArt }) {
  const loop = !useReducedMotion();
  return (
    <svg viewBox="0 0 400 400" className="story-svg" aria-hidden="true">
      {art === 'offline' && <Offline loop={loop} />}
      {art === 'voice' && <Voice loop={loop} />}
      {art === 'muster' && <Muster />}
      {art === 'leak' && <Leak loop={loop} />}
      {art === 'mbook' && <MBook />}
      {art === 'forecast' && <Forecast />}
    </svg>
  );
}
