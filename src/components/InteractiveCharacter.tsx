import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CHARACTER_QUIPS } from '../data/portfolioData';
import { useTheme } from '../context/ThemeContext';
import { sound } from '../utils/sound';

interface ConfettiPiece {
  id: number;
  x: number;
  y: number;
  rotate: number;
  color: string;
  shape: 'circle' | 'square' | 'triangle';
}

const CONFETTI_COLORS = ['#FF5A36', '#FFD166', '#38BDF8', '#34D399', '#A855F7'];

export const InteractiveCharacter: React.FC = () => {
  const { resolvedTheme } = useTheme();
  const isDark = resolvedTheme === 'dark';

  const containerRef = useRef<HTMLDivElement>(null);
  const [eyeOffset, setEyeOffset] = useState({ x: 0, y: 0 });
  const [headTilt, setHeadTilt] = useState({ rotate: 0, x: 0, y: 0 });
  const [clickCount, setClickCount] = useState(0);
  const [isJumping, setIsJumping] = useState(false);
  const [isBlinking, setIsBlinking] = useState(false);
  const [confetti, setConfetti] = useState<ConfettiPiece[]>([]);
  const [hasInteracted, setHasInteracted] = useState(false);

  const targetOffset = useRef({ x: 0, y: 0 });
  const currentOffset = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const dx = e.clientX - centerX;
      const dy = e.clientY - centerY;
      const distance = Math.hypot(dx, dy) || 1;
      const maxRange = 420;
      const factor = Math.min(distance / maxRange, 1);
      const angle = Math.atan2(dy, dx);

      targetOffset.current = {
        x: Math.cos(angle) * 7.5 * factor,
        y: Math.sin(angle) * 5.5 * factor,
      };
    };

    window.addEventListener('mousemove', handleMouseMove);
    let rafId = 0;

    const animate = () => {
      currentOffset.current.x += (targetOffset.current.x - currentOffset.current.x) * 0.14;
      currentOffset.current.y += (targetOffset.current.y - currentOffset.current.y) * 0.14;

      const x = Number(currentOffset.current.x.toFixed(2));
      const y = Number(currentOffset.current.y.toFixed(2));

      setEyeOffset({ x, y });
      setHeadTilt({
        rotate: x * 0.7,
        x: x * 0.8,
        y: y * 0.6,
      });

      rafId = window.requestAnimationFrame(animate);
    };

    rafId = window.requestAnimationFrame(animate);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setIsBlinking(true);
      window.setTimeout(() => setIsBlinking(false), 140);
    }, 3800);
    return () => window.clearInterval(interval);
  }, []);

  const handleCharacterClick = () => {
    sound.playCharacterBoop();
    setHasInteracted(true);
    setClickCount((c) => c + 1);
    setIsJumping(true);
    window.setTimeout(() => setIsJumping(false), 520);

    const baseId = Date.now();
    const pieces: ConfettiPiece[] = Array.from({ length: 10 }, (_, idx) => {
      const angle = (Math.PI * 2 * idx) / 10 + (Math.random() - 0.5) * 0.35;
      const dist = 70 + Math.random() * 65;
      return {
        id: baseId + idx,
        x: Math.cos(angle) * dist,
        y: Math.sin(angle) * dist - 20,
        rotate: Math.random() * 360,
        color: CONFETTI_COLORS[idx % CONFETTI_COLORS.length],
        shape: (['circle', 'square', 'triangle'] as const)[idx % 3],
      };
    });

    setConfetti(pieces);
    window.setTimeout(() => {
      setConfetti((prev) => prev.filter((p) => p.id < baseId));
    }, 750);
  };

  const currentQuip = CHARACTER_QUIPS[clickCount % CHARACTER_QUIPS.length];
  const isSurprised = isJumping;

  const strokeColor = isDark ? '#F5F5F7' : '#141414';
  const skinFill = isDark ? '#E6E2DA' : '#F7F5F0';
  const sweaterFill = isDark ? '#1E222B' : '#141414';
  const hairFill = isDark ? '#252A35' : '#141414';

  return (
    <div
      ref={containerRef}
      className="relative flex flex-col items-center justify-center select-none"
    >
      {/* Floating speech / callout tag */}
      <AnimatePresence mode="wait">
        <motion.div
          key={hasInteracted ? clickCount : 'prompt'}
          initial={{ opacity: 0, y: 8, scale: 0.92 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -6, scale: 0.95 }}
          transition={{ duration: 0.22 }}
          className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#141414]/15 bg-white px-4 py-2 text-xs font-medium text-[#141414] shadow-[0_6px_24px_rgba(20,20,20,0.06)] dark:border-white/15 dark:bg-[#15181E] dark:text-[#F5F5F7] dark:shadow-[0_6px_24px_rgba(0,0,0,0.4)]"
        >
          <span className="h-2 w-2 rounded-full bg-[#FF5A36]" />
          <span className="font-mono tracking-tight">
            {hasInteracted ? currentQuip : 'psst… click me! ↙'}
          </span>
        </motion.div>
      </AnimatePresence>

      {/* Interactive SVG Mascot */}
      <div className="relative flex items-center justify-center">
        {/* Confetti burst */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <AnimatePresence>
            {confetti.map((piece) => (
              <motion.span
                key={piece.id}
                initial={{ opacity: 1, x: 0, y: 0, scale: 0.5, rotate: 0 }}
                animate={{
                  opacity: 0,
                  x: piece.x,
                  y: piece.y,
                  scale: 1.1,
                  rotate: piece.rotate,
                }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                className="absolute block"
                style={{
                  width: piece.shape === 'triangle' ? 0 : 9,
                  height: piece.shape === 'triangle' ? 0 : 9,
                  backgroundColor: piece.shape === 'triangle' ? 'transparent' : piece.color,
                  borderRadius: piece.shape === 'circle' ? '9999px' : '2px',
                  borderLeft: piece.shape === 'triangle' ? '5px solid transparent' : undefined,
                  borderRight: piece.shape === 'triangle' ? '5px solid transparent' : undefined,
                  borderBottom: piece.shape === 'triangle' ? `9px solid ${piece.color}` : undefined,
                }}
              />
            ))}
          </AnimatePresence>
        </div>

        <motion.button
          type="button"
          onClick={handleCharacterClick}
          aria-label="Interactive developer mascot — click for a reaction"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.94 }}
          animate={
            isJumping
              ? {
                  y: [0, -24, 4, -8, 0],
                  scaleX: [1, 0.92, 1.08, 0.97, 1],
                  scaleY: [1, 1.09, 0.9, 1.03, 1],
                  rotate: [0, -4, 4, -2, 0],
                }
              : {
                  y: [0, -5, 0],
                }
          }
          transition={
            isJumping
              ? { duration: 0.5, ease: 'easeOut' }
              : { duration: 3.6, repeat: Infinity, ease: 'easeInOut' }
          }
          className="group relative cursor-pointer rounded-[32px] p-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5A36]"
        >
          {/* Ambient coral halo */}
          <div className="pointer-events-none absolute inset-4 -z-10 rounded-full bg-[#FF5A36]/15 blur-2xl transition-opacity duration-300 group-hover:bg-[#FF5A36]/25 dark:bg-[#FF5A36]/25 dark:group-hover:bg-[#FF5A36]/35" />

          <svg
            width="240"
            height="250"
            viewBox="0 0 240 250"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="h-[210px] w-[200px] sm:h-[245px] sm:w-[235px]"
          >
            {/* Ground shadow */}
            <ellipse
              cx="120"
              cy="232"
              rx={isJumping ? 46 : 62}
              ry={isJumping ? 7 : 10}
              fill={isDark ? '#000000' : '#141414'}
              fillOpacity={isDark ? 0.45 : 0.12}
            />

            {/* Shoulders / Sweater */}
            <path
              d="M58 220C58 182 84 164 120 164C156 164 182 182 182 220H58Z"
              fill={sweaterFill}
              stroke={isDark ? '#F5F5F7' : 'none'}
              strokeWidth={isDark ? '3' : '0'}
            />
            {/* Coral collar stripe */}
            <path
              d="M96 166C103 176 111 180 120 180C129 180 137 176 144 166"
              stroke="#FF5A36"
              strokeWidth="6"
              strokeLinecap="round"
            />
            {/* Waving hand */}
            <motion.g
              animate={
                isJumping
                  ? { rotate: [0, 28, -18, 22, 0] }
                  : { rotate: [0, 6, 0, -4, 0] }
              }
              transition={{
                duration: isJumping ? 0.5 : 3,
                repeat: isJumping ? 0 : Infinity,
                ease: 'easeInOut',
              }}
              style={{ originX: '180px', originY: '190px' }}
            >
              <rect
                x="176"
                y="168"
                width="26"
                height="44"
                rx="13"
                transform="rotate(20 176 168)"
                fill="#FF5A36"
              />
              <circle
                cx="192"
                cy="166"
                r="11"
                fill={skinFill}
                stroke={strokeColor}
                strokeWidth="3.5"
              />
            </motion.g>

            {/* Head group with cursor tilt */}
            <g
              transform={`translate(${headTilt.x}, ${headTilt.y}) rotate(${headTilt.rotate} 120 108)`}
            >
              {/* Ears */}
              <circle cx="52" cy="112" r="13" fill={skinFill} stroke={strokeColor} strokeWidth="4" />
              <circle cx="188" cy="112" r="13" fill={skinFill} stroke={strokeColor} strokeWidth="4" />

              {/* Head base */}
              <rect
                x="56"
                y="46"
                width="128"
                height="124"
                rx="54"
                fill={skinFill}
                stroke={strokeColor}
                strokeWidth="4.5"
              />

              {/* Hair / Beanie Cap */}
              <path
                d="M54 90C54 54 82 32 120 32C158 32 186 54 186 90C172 78 148 74 120 74C92 74 68 78 54 90Z"
                fill={hairFill}
                stroke={isDark ? '#F5F5F7' : 'none'}
                strokeWidth={isDark ? '2.5' : '0'}
              />
              {/* Coral cap badge */}
              <circle cx="120" cy="52" r="8" fill="#FF5A36" />

              {/* Glasses frame */}
              <rect
                x="72"
                y="92"
                width="42"
                height="32"
                rx="12"
                fill="#FFFFFF"
                stroke="#141414"
                strokeWidth="3.5"
              />
              <rect
                x="126"
                y="92"
                width="42"
                height="32"
                rx="12"
                fill="#FFFFFF"
                stroke="#141414"
                strokeWidth="3.5"
              />
              <line x1="114" y1="108" x2="126" y2="108" stroke="#141414" strokeWidth="3.5" />

              {/* Eyes / Pupils tracking mouse */}
              {isBlinking ? (
                <>
                  <line
                    x1="84"
                    y1="108"
                    x2="102"
                    y2="108"
                    stroke="#141414"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                  />
                  <line
                    x1="138"
                    y1="108"
                    x2="156"
                    y2="108"
                    stroke="#141414"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                  />
                </>
              ) : (
                <>
                  <circle
                    cx={93 + eyeOffset.x}
                    cy={108 + eyeOffset.y}
                    r={isSurprised ? 7.5 : 6}
                    fill="#141414"
                  />
                  <circle
                    cx={95 + eyeOffset.x}
                    cy={106 + eyeOffset.y}
                    r="2"
                    fill="#FFFFFF"
                  />
                  <circle
                    cx={147 + eyeOffset.x}
                    cy={108 + eyeOffset.y}
                    r={isSurprised ? 7.5 : 6}
                    fill="#141414"
                  />
                  <circle
                    cx={149 + eyeOffset.x}
                    cy={106 + eyeOffset.y}
                    r="2"
                    fill="#FFFFFF"
                  />
                </>
              )}

              {/* Cheeks */}
              <circle cx="75" cy="134" r="6" fill="#FF5A36" fillOpacity="0.38" />
              <circle cx="165" cy="134" r="6" fill="#FF5A36" fillOpacity="0.38" />

              {/* Mouth */}
              {isSurprised ? (
                <circle
                  cx="120"
                  cy="144"
                  r="8"
                  fill="#FF5A36"
                  stroke="#141414"
                  strokeWidth="3"
                />
              ) : (
                <path
                  d="M104 140C109 149 131 149 136 140"
                  stroke="#141414"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
              )}
            </g>
          </svg>
        </motion.button>
      </div>
    </div>
  );
};
