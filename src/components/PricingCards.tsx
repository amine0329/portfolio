import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Check, Sparkles } from 'lucide-react';
import { PRICING_TIERS } from '../data/portfolioData';
import { sound } from '../utils/sound';

interface PricingCardsProps {
  onSelectPlan: (planName: string) => void;
}

export const PricingCards: React.FC<PricingCardsProps> = ({ onSelectPlan }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 50, y: 50, active: false });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setMousePos({ x, y, active: true });
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setMousePos((prev) => ({ ...prev, active: false }))}
      className="relative"
    >
      <div className="mb-4 flex items-center justify-end">
        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-widest text-[#666666] dark:text-[#A0A6B2]">
          <Sparkles className="h-3.5 w-3.5 text-[#FF5A36]" />
          MOVE YOUR MOUSE
        </span>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {PRICING_TIERS.map((tier, index) => {
          const isDarkCard = Boolean(tier.highlighted);
          const tiltX = mousePos.active ? (mousePos.y - 50) * -0.08 : 0;
          const tiltY = mousePos.active ? (mousePos.x - 50) * 0.08 : 0;

          return (
            <motion.div
              key={tier.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: index * 0.1 }}
              animate={{
                rotateX: tiltX,
                rotateY: tiltY,
              }}
              style={{ transformPerspective: 1000 }}
              className={`group relative overflow-hidden rounded-[26px] border p-8 transition-shadow duration-300 sm:p-10 ${
                isDarkCard
                  ? 'border-[#161616] bg-[#161616] text-[#F7F5F0] shadow-[0_24px_60px_rgba(20,20,20,0.18)] dark:border-[#FF5A36]/40 dark:bg-[#1B1F28] dark:shadow-[0_24px_60px_rgba(0,0,0,0.45)]'
                  : 'border-[#141414]/10 bg-white text-[#141414] shadow-[0_12px_36px_rgba(20,20,20,0.05)] dark:border-white/12 dark:bg-[#15181E] dark:text-[#F5F5F7]'
              }`}
            >
              {/* Interactive mouse spotlight */}
              <div
                className="pointer-events-none absolute inset-0 transition-opacity duration-300"
                style={{
                  opacity: mousePos.active ? 1 : 0,
                  background: isDarkCard
                    ? `radial-gradient(420px circle at ${mousePos.x}% ${mousePos.y}%, rgba(255, 90, 54, 0.18), transparent 60%)`
                    : `radial-gradient(420px circle at ${mousePos.x}% ${mousePos.y}%, rgba(255, 90, 54, 0.12), transparent 60%)`,
                }}
              />

              <div className="relative z-10 flex h-full flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
                      {tier.name}
                    </h3>
                    {tier.badge && (
                      <span className="rounded-full bg-[#FF5A36] px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-white">
                        {tier.badge}
                      </span>
                    )}
                  </div>

                  <p
                    className={`mt-2 text-sm ${
                      isDarkCard
                        ? 'text-[#F7F5F0]/70'
                        : 'text-[#666666] dark:text-[#A0A6B2]'
                    }`}
                  >
                    {tier.tagline}
                  </p>

                  <div className="mt-7 border-y border-current/10 py-5">
                    <span className="font-mono text-xs uppercase tracking-wider opacity-60">
                      Pricing
                    </span>
                    <p className="mt-1 font-display text-3xl font-bold tracking-tight">
                      {tier.priceLabel}
                    </p>
                  </div>

                  <ul className="mt-7 space-y-3.5">
                    {tier.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-3 text-sm">
                        <span
                          className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                            isDarkCard
                              ? 'bg-[#FF5A36]/20 text-[#FF5A36]'
                              : 'bg-[#141414]/10 text-[#141414] dark:bg-white/10 dark:text-[#F5F5F7]'
                          }`}
                        >
                          <Check className="h-3.5 w-3.5" />
                        </span>
                        <span
                          className={
                            isDarkCard
                              ? 'text-[#F7F5F0]/90'
                              : 'text-[#141414]/85 dark:text-[#F5F5F7]/85'
                          }
                        >
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-9">
                  <button
                    type="button"
                    onClick={() => {
                      sound.playClick();
                      onSelectPlan(tier.name);
                    }}
                    className={`inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold transition-all duration-200 ${
                      isDarkCard
                        ? 'bg-[#FF5A36] text-white hover:bg-[#ff6d4d]'
                        : 'bg-[#141414] text-[#F7F5F0] hover:bg-[#FF5A36] dark:bg-white dark:text-[#141414] dark:hover:bg-[#FF5A36] dark:hover:text-white'
                    }`}
                  >
                    <span>{tier.ctaText}</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </button>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};
