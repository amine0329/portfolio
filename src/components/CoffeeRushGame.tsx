import React, { useEffect, useRef, useState } from 'react';
import { Heart, Play, RotateCcw, Trophy } from 'lucide-react';
import { sound } from '../utils/sound';

type ItemKind = 'coffee' | 'idea' | 'rev';

interface FallingItem {
  id: number;
  x: number;
  y: number;
  speed: number;
  kind: ItemKind;
  radius: number;
}

interface FloatingPopup {
  id: number;
  x: number;
  y: number;
  text: string;
  color: string;
  alpha: number;
}

type GamePhase = 'idle' | 'playing' | 'ended';

const CANVAS_W = 680;
const CANVAS_H = 340;
const PLAYER_W = 68;
const PLAYER_H = 26;
const GAME_DURATION = 30;

export const CoffeeRushGame: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [phase, setPhase] = useState<GamePhase>('idle');
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(GAME_DURATION);
  const [lives, setLives] = useState(3);
  const [bestScore, setBestScore] = useState(0);
  const [endReason, setEndReason] = useState<'time' | 'lives'>('time');

  const stateRef = useRef({
    phase: 'idle' as GamePhase,
    playerX: CANVAS_W / 2,
    keys: { left: false, right: false },
    items: [] as FallingItem[],
    popups: [] as FloatingPopup[],
    score: 0,
    lives: 3,
    timeLeft: GAME_DURATION,
    lastSpawn: 0,
    nextId: 1,
    hitFlash: 0,
  });

  const startGame = () => {
    sound.playClick();
    stateRef.current = {
      phase: 'playing',
      playerX: CANVAS_W / 2,
      keys: { left: false, right: false },
      items: [],
      popups: [],
      score: 0,
      lives: 3,
      timeLeft: GAME_DURATION,
      lastSpawn: performance.now(),
      nextId: 1,
      hitFlash: 0,
    };
    setScore(0);
    setLives(3);
    setTimeLeft(GAME_DURATION);
    setPhase('playing');
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (stateRef.current.phase !== 'playing') return;
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
        stateRef.current.keys.left = true;
      }
      if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
        stateRef.current.keys.right = true;
      }
    };

    const onKeyUp = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
        stateRef.current.keys.left = false;
      }
      if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
        stateRef.current.keys.right = false;
      }
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
    };
  }, []);

  useEffect(() => {
    if (phase !== 'playing') return;
    const timer = window.setInterval(() => {
      const s = stateRef.current;
      if (s.phase !== 'playing') return;
      s.timeLeft -= 1;
      setTimeLeft(Math.max(0, s.timeLeft));

      if (s.timeLeft <= 0) {
        s.phase = 'ended';
        setPhase('ended');
        setEndReason('time');
        setBestScore((prev) => Math.max(prev, s.score));
        sound.playSuccess();
      }
    }, 1000);
    return () => window.clearInterval(timer);
  }, [phase]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let lastTime = performance.now();

    const drawScene = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      const s = stateRef.current;

      if (s.phase === 'playing') {
        const moveSpeed = 420;
        if (s.keys.left) s.playerX -= moveSpeed * dt;
        if (s.keys.right) s.playerX += moveSpeed * dt;
        s.playerX = Math.max(
          PLAYER_W / 2 + 12,
          Math.min(CANVAS_W - PLAYER_W / 2 - 12, s.playerX)
        );

        const spawnInterval = Math.max(360, 560 - (GAME_DURATION - s.timeLeft) * 5);
        if (now - s.lastSpawn > spawnInterval) {
          s.lastSpawn = now;
          const roll = Math.random();
          let kind: ItemKind = 'coffee';
          if (roll > 0.72) kind = 'rev';
          else if (roll > 0.52) kind = 'idea';

          s.items.push({
            id: s.nextId++,
            x: 34 + Math.random() * (CANVAS_W - 68),
            y: -24,
            speed: 170 + Math.random() * 115 + (GAME_DURATION - s.timeLeft) * 3.5,
            kind,
            radius: kind === 'rev' ? 20 : 18,
          });
        }

        const playerTop = CANVAS_H - 48;
        const remaining: FallingItem[] = [];

        for (const item of s.items) {
          item.y += item.speed * dt;

          const hitX = Math.abs(item.x - s.playerX) < PLAYER_W / 2 + item.radius * 0.7;
          const hitY =
            item.y + item.radius >= playerTop &&
            item.y - item.radius <= playerTop + PLAYER_H;

          if (hitX && hitY) {
            if (item.kind === 'coffee') {
              s.score += 1;
              setScore(s.score);
              sound.playCatchCoffee();
              s.popups.push({
                id: s.nextId++,
                x: item.x,
                y: playerTop - 10,
                text: '+1',
                color: '#FFD166',
                alpha: 1,
              });
            } else if (item.kind === 'idea') {
              s.score += 3;
              setScore(s.score);
              sound.playCatchIdea();
              s.popups.push({
                id: s.nextId++,
                x: item.x,
                y: playerTop - 10,
                text: '+3 IDEA!',
                color: '#34D399',
                alpha: 1,
              });
            } else {
              s.lives -= 1;
              s.hitFlash = 0.25;
              setLives(Math.max(0, s.lives));
              sound.playHitRevision();
              s.popups.push({
                id: s.nextId++,
                x: item.x,
                y: playerTop - 10,
                text: '-1 LIFE',
                color: '#FF5A36',
                alpha: 1,
              });

              if (s.lives <= 0) {
                s.phase = 'ended';
                setPhase('ended');
                setEndReason('lives');
                setBestScore((prev) => Math.max(prev, s.score));
                sound.playGameOver();
              }
            }
            continue;
          }

          if (item.y < CANVAS_H + 35) {
            remaining.push(item);
          }
        }
        s.items = remaining;

        if (s.hitFlash > 0) {
          s.hitFlash = Math.max(0, s.hitFlash - dt);
        }

        s.popups = s.popups
          .map((p) => ({ ...p, y: p.y - 42 * dt, alpha: p.alpha - 1.5 * dt }))
          .filter((p) => p.alpha > 0);
      }

      ctx.clearRect(0, 0, CANVAS_W, CANVAS_H);
      ctx.fillStyle = '#15181E';
      ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);

      ctx.strokeStyle = 'rgba(245, 245, 247, 0.05)';
      ctx.lineWidth = 1;
      for (let gx = 0; gx < CANVAS_W; gx += 34) {
        ctx.beginPath();
        ctx.moveTo(gx, 0);
        ctx.lineTo(gx, CANVAS_H);
        ctx.stroke();
      }
      for (let gy = 0; gy < CANVAS_H; gy += 34) {
        ctx.beginPath();
        ctx.moveTo(0, gy);
        ctx.lineTo(CANVAS_W, gy);
        ctx.stroke();
      }

      if (s.hitFlash > 0) {
        ctx.fillStyle = `rgba(255, 90, 54, ${s.hitFlash * 0.6})`;
        ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);
      }

      for (const item of s.items) {
        if (item.kind === 'rev') {
          ctx.fillStyle = '#FF5A36';
          ctx.beginPath();
          ctx.roundRect(item.x - 23, item.y - 14, 46, 28, 8);
          ctx.fill();

          ctx.fillStyle = '#F7F5F0';
          ctx.font = 'bold 12px "JetBrains Mono", monospace';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText('REV', item.x, item.y + 1);
        } else if (item.kind === 'idea') {
          ctx.fillStyle = 'rgba(52, 211, 153, 0.18)';
          ctx.beginPath();
          ctx.arc(item.x, item.y, 20, 0, Math.PI * 2);
          ctx.fill();

          ctx.font = '22px sans-serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText('💡', item.x, item.y + 1);
        } else {
          ctx.fillStyle = 'rgba(255, 209, 102, 0.15)';
          ctx.beginPath();
          ctx.arc(item.x, item.y, 20, 0, Math.PI * 2);
          ctx.fill();

          ctx.font = '22px sans-serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText('☕', item.x, item.y + 1);
        }
      }

      const px = s.playerX;
      const py = CANVAS_H - 42;

      ctx.fillStyle = '#F7F5F0';
      ctx.beginPath();
      ctx.roundRect(px - PLAYER_W / 2, py, PLAYER_W, PLAYER_H, 13);
      ctx.fill();

      ctx.fillStyle = '#FF5A36';
      ctx.beginPath();
      ctx.roundRect(px - 16, py + 6, 32, 6, 3);
      ctx.fill();

      ctx.fillStyle = '#141414';
      ctx.beginPath();
      ctx.arc(px - 12, py + 17, 2.5, 0, Math.PI * 2);
      ctx.arc(px + 12, py + 17, 2.5, 0, Math.PI * 2);
      ctx.fill();

      for (const p of s.popups) {
        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.fillStyle = p.color;
        ctx.font = 'bold 13px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.fillText(p.text, p.x, p.y);
        ctx.globalAlpha = 1;
      }

      rafId = window.requestAnimationFrame(drawScene);
    };

    rafId = window.requestAnimationFrame(drawScene);
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (stateRef.current.phase !== 'playing') return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const scaleX = CANVAS_W / rect.width;
    const nextX = (e.clientX - rect.left) * scaleX;
    stateRef.current.playerX = Math.max(
      PLAYER_W / 2 + 12,
      Math.min(CANVAS_W - PLAYER_W / 2 - 12, nextX)
    );
  };

  const formattedScore = String(score).padStart(3, '0');
  const formattedTime = String(timeLeft).padStart(2, '0');

  return (
    <div className="overflow-hidden rounded-[28px] border border-[#141414]/15 bg-[#161616] p-5 text-[#F7F5F0] shadow-[0_24px_60px_rgba(20,20,20,0.16)] sm:p-8 dark:border-white/12 dark:bg-[#15181E] dark:shadow-[0_24px_60px_rgba(0,0,0,0.45)]">
      {/* HUD Bar */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 font-mono text-xs sm:text-sm">
        <div className="flex items-center gap-5">
          <div>
            <span className="text-white/50">SCORE </span>
            <span className="font-bold text-[#FFD166]">{formattedScore}</span>
          </div>
          <div>
            <span className="text-white/50">TIME </span>
            <span className={`font-bold ${timeLeft <= 7 ? 'text-[#FF5A36]' : 'text-white'}`}>
              {formattedTime}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5" aria-label={`Lives remaining: ${lives}`}>
            {[0, 1, 2].map((heartIdx) => (
              <Heart
                key={heartIdx}
                className={`h-4 w-4 transition-all ${
                  heartIdx < lives
                    ? 'fill-[#FF5A36] text-[#FF5A36]'
                    : 'text-white/20'
                }`}
              />
            ))}
          </div>
          {bestScore > 0 && (
            <div className="hidden items-center gap-1 text-white/60 sm:flex">
              <Trophy className="h-3.5 w-3.5 text-[#FFD166]" />
              <span>BEST {String(bestScore).padStart(3, '0')}</span>
            </div>
          )}
        </div>
      </div>

      {/* Canvas Container */}
      <div className="relative overflow-hidden rounded-2xl border border-white/10">
        <canvas
          ref={canvasRef}
          width={CANVAS_W}
          height={CANVAS_H}
          onPointerMove={handlePointerMove}
          onPointerDown={handlePointerMove}
          className="block aspect-[2/1] w-full cursor-crosshair touch-none bg-[#15181E]"
        />

        {/* Idle Overlay */}
        {phase === 'idle' && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#15181E]/85 p-6 text-center backdrop-blur-[2px]">
            <p className="font-mono text-xs uppercase tracking-widest text-[#FF5A36]">
              30-SECOND ARCADE CHALLENGE
            </p>
            <h4 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
              Coffee Rush
            </h4>
            <p className="mt-2 max-w-md text-xs text-white/75 sm:text-sm">
              Catch <span className="font-semibold text-[#FFD166]">☕ Coffee (+1)</span> and{' '}
              <span className="font-semibold text-[#34D399]">💡 Big Ideas (+3)</span>. Dodge{' '}
              <span className="font-semibold text-[#FF5A36]">REV (−1 life)</span>!
            </p>
            <button
              type="button"
              onClick={startGame}
              className="mt-5 inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#FF5A36] px-6 py-3 font-mono text-xs font-bold uppercase tracking-wider text-white transition hover:scale-105 hover:bg-[#ff6c4c]"
            >
              <Play className="h-4 w-4 fill-current" />
              Play · 30s
            </button>
            <p className="mt-3 font-mono text-[11px] text-white/50">
              Move with Mouse / Touch or ← → / A D keys
            </p>
          </div>
        )}

        {/* Game Over / Victory Overlay */}
        {phase === 'ended' && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#15181E]/90 p-6 text-center backdrop-blur-sm">
            <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-[#FFD166]">
              {endReason === 'time' ? 'Deadline Met!' : 'Buried in Revisions!'}
            </span>
            <h4 className="mt-3 font-display text-3xl font-bold text-white sm:text-4xl">
              Final Score: {score}
            </h4>
            <p className="mt-1.5 text-sm text-white/70">
              {score >= 25
                ? 'Peak caffeinated engineering output!'
                : score >= 12
                ? 'Solid sprint — ready for deploy.'
                : 'Needs one more espresso shot.'}
            </p>
            <button
              type="button"
              onClick={startGame}
              className="mt-5 inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#F7F5F0] px-6 py-3 font-mono text-xs font-bold uppercase tracking-wider text-[#141414] transition hover:scale-105 hover:bg-[#FF5A36] hover:text-white"
            >
              <RotateCcw className="h-4 w-4" />
              Play again
            </button>
          </div>
        )}
      </div>

      {/* Legend */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 font-mono text-[11px] text-white/60">
        <div className="flex flex-wrap items-center gap-4">
          <span>☕ Coffee = +1 pt</span>
          <span>💡 Big Idea = +3 pts</span>
          <span className="text-[#FF5A36]">REV = −1 life</span>
        </div>
        <span>Controls: Mouse / Touch / ← → / A D</span>
      </div>
    </div>
  );
};
