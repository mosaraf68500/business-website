/**
 * Minimal dependency-free replacement for the `canvas-confetti` side-cannon
 * effect used on the original booking success screen.
 */

interface CannonOptions {
  particleCount: number;
  /** Launch angle in degrees (90 = straight up). */
  angle: number;
  spread: number;
  origin: { x: number; y: number };
  colors: string[];
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  tilt: number;
  tiltSpeed: number;
  size: number;
  color: string;
  life: number;
}

const GRAVITY = 0.35;
const DECAY = 0.92;
const LIFETIME = 180;

export const BRAND_CONFETTI_COLORS = ["hsl(215,85%,45%)", "#ffffff", "hsl(215,85%,65%)"];

/** Fires two side cannons continuously for `durationMs`; returns a cleanup fn. */
export function fireSideCannons(durationMs = 1500, colors = BRAND_CONFETTI_COLORS): () => void {
  if (typeof window === "undefined") return () => undefined;
  if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return () => undefined;

  const canvas = document.createElement("canvas");
  canvas.style.cssText = "position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:100";
  document.body.appendChild(canvas);
  const ctx = canvas.getContext("2d");
  const dpr = window.devicePixelRatio || 1;
  const resize = () => {
    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;
  };
  resize();
  window.addEventListener("resize", resize);

  const particles: Particle[] = [];
  const spawn = ({ particleCount, angle, spread, origin, colors: palette }: CannonOptions) => {
    for (let i = 0; i < particleCount; i++) {
      const rad = ((angle + (Math.random() - 0.5) * spread) * Math.PI) / 180;
      const velocity = (30 + Math.random() * 20) * dpr * 0.5;
      particles.push({
        x: origin.x * canvas.width,
        y: origin.y * canvas.height,
        vx: Math.cos(rad) * velocity,
        vy: -Math.sin(rad) * velocity,
        tilt: Math.random() * Math.PI,
        tiltSpeed: 0.1 + Math.random() * 0.2,
        size: (6 + Math.random() * 4) * dpr,
        color: palette[Math.floor(Math.random() * palette.length)],
        life: LIFETIME,
      });
    }
  };

  const end = Date.now() + durationMs;
  let frame = 0;
  const tick = () => {
    if (Date.now() < end) {
      spawn({ particleCount: 3, angle: 60, spread: 55, origin: { x: 0, y: 0.7 }, colors });
      spawn({ particleCount: 3, angle: 120, spread: 55, origin: { x: 1, y: 0.7 }, colors });
    }
    if (ctx) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.vx *= DECAY;
        p.vy = p.vy * DECAY + GRAVITY * dpr;
        p.x += p.vx;
        p.y += p.vy;
        p.tilt += p.tiltSpeed;
        p.life -= 1;
        if (p.life <= 0 || p.y > canvas.height) {
          particles.splice(i, 1);
          continue;
        }
        ctx.globalAlpha = Math.min(1, p.life / 60);
        ctx.fillStyle = p.color;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.tilt);
        ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
        ctx.restore();
      }
    }
    if (Date.now() < end || particles.length > 0) frame = requestAnimationFrame(tick);
    else cleanup();
  };

  const cleanup = () => {
    cancelAnimationFrame(frame);
    window.removeEventListener("resize", resize);
    canvas.remove();
  };

  frame = requestAnimationFrame(tick);
  return cleanup;
}
