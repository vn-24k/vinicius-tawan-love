import React from 'react';
import defaultItems from '../data/marquee.json';

interface MagneticMarqueeProps {
  text?: string[];
  /** Mantido por compatibilidade; a duração da animação é fixa (35s). */
  speed?: number;
  direction?: 'left' | 'right';
}

export const MagneticMarquee: React.FC<MagneticMarqueeProps> = ({
  text,
  direction = 'left'
}) => {
  const items = text && text.length > 0 ? text : defaultItems;

  return (
    <div className="relative w-full overflow-hidden py-4 border-y border-[#d4a359]/20 bg-black/25 backdrop-blur-sm select-none z-10">
      {/* Edge gradient masks */}
      <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-[#07050a]/90 to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-[#07050a]/90 to-transparent z-10 pointer-events-none" />

      {/* Leitores de tela recebem a lista uma única vez; a faixa animada (repetida) fica oculta para eles */}
      <ul className="sr-only">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>

      <div
        aria-hidden="true"
        className="flex whitespace-nowrap animate-marquee items-center space-x-8"
        style={{
          display: 'inline-flex',
          animation: `marquee 35s linear infinite ${direction === 'right' ? 'reverse' : 'normal'}`
        }}
      >
        {[...items, ...items, ...items].map((item, idx) => (
          <div key={idx} className="flex items-center space-x-6 text-xs font-mono uppercase tracking-[0.2em]">
            <span className="text-stone-300 font-medium hover:text-[#d4a359] transition-colors cursor-default">
              {item}
            </span>
            <span className="text-[#d4a359] text-sm">◆</span>
          </div>
        ))}
      </div>

      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-33.333%); }
        }
        .animate-marquee:hover {
          animation-play-state: paused;
        }
      `}</style>
    </div>
  );
};
