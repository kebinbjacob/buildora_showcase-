'use client';

import { motion, useReducedMotion } from 'framer-motion';

const tools = [
  { name: 'Tally', x: 90, y: 70 },
  { name: 'Excel', x: 90, y: 200 },
  { name: 'WhatsApp groups', x: 90, y: 330 },
];
const hub = { x: 560, y: 200 };

/** Three disconnected tools on the left; one Buildora hub on the right, joined by lines that draw in. */
export default function ToolsToHub() {
  const calm = useReducedMotion();
  const draw = (delay: number) =>
    calm
      ? {}
      : {
          initial: { pathLength: 0, opacity: 0 },
          whileInView: { pathLength: 1, opacity: 1 },
          viewport: { once: true },
          transition: { duration: 1.1, delay, ease: 'easeInOut' as const },
        };

  return (
    <svg className="hub" viewBox="0 0 700 400" role="img" aria-label="Tally, Excel and WhatsApp groups replaced by one Buildora system">
      {tools.map((t, i) => (
        <g key={t.name}>
          <motion.path
            d={`M${t.x + 120} ${t.y} C ${t.x + 260} ${t.y}, ${hub.x - 200} ${hub.y}, ${hub.x - 70} ${hub.y}`}
            fill="none"
            stroke="#f47a1f"
            strokeWidth="2.5"
            strokeDasharray="1 0"
            {...draw(0.2 + i * 0.15)}
          />
          <rect x={t.x - 70} y={t.y - 26} width="190" height="52" rx="26" fill="#23262e" stroke="#3a3e47" />
          <text x={t.x + 25} y={t.y + 6} textAnchor="middle" fill="#e8e4dd" fontSize="17">
            {t.name}
          </text>
        </g>
      ))}
      <motion.g
        initial={calm ? false : { scale: 0.6, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ type: 'spring', stiffness: 160, damping: 16, delay: 0.9 }}
        style={{ transformOrigin: `${hub.x}px ${hub.y}px` }}
      >
        <circle cx={hub.x} cy={hub.y} r="88" fill="url(#hubfill)" />
        <circle cx={hub.x} cy={hub.y} r="104" fill="none" stroke="#f47a1f" strokeOpacity="0.35" strokeWidth="2" />
        <text x={hub.x} y={hub.y - 4} textAnchor="middle" fill="#fff" fontSize="26" fontWeight="700">
          Buildora
        </text>
        <text x={hub.x} y={hub.y + 24} textAnchor="middle" fill="#fff" fillOpacity="0.85" fontSize="14">
          one database
        </text>
      </motion.g>
      <defs>
        <linearGradient id="hubfill" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f7931e" />
          <stop offset="1" stopColor="#d9480f" />
        </linearGradient>
      </defs>
    </svg>
  );
}
