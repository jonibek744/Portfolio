import React, { useEffect, useRef } from 'react';
import { Theme } from '../types/portfolio';

interface AnimatedBackgroundProps {
  theme: Theme;
}

interface Particle3D {
  baseX: number;
  baseY: number;
  baseZ: number;
  dx: number;
  dy: number;
  vx: number;
  vy: number;
  hueIndex: number;
  isAccent: boolean;
}

interface WordParticle {
  x: number;
  y: number;
  tx: number;
  ty: number;
  vx: number;
  vy: number;
  size: number;
  phase: number;
  hueIndex: number;
}

interface ShootingComet {
  x: number;
  y: number;
  vx: number;
  vy: number;
  length: number;
  alpha: number;
}

interface Shockwave {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  alpha: number;
}

export const AnimatedBackground: React.FC<AnimatedBackgroundProps> = ({ theme }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const spotlightRef = useRef<HTMLDivElement | null>(null);
  const cursorRingRef = useRef<HTMLDivElement | null>(null);
  const cursorDotRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const hasFinePointer =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(pointer: fine)').matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let animId = 0;

    const pointer = { x: -9999, y: -9999, active: false };
    const cursorPos = { x: -100, y: -100, tx: -100, ty: -100, scale: 1, targetScale: 1 };
    let scrollY = window.scrollY || 0;

    // 3D undulating background lattice
    const cols = width < 640 ? 10 : 15;
    const rows = width < 640 ? 7 : 9;
    const particles: Particle3D[] = [];

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const nx = (c / (cols - 1) - 0.5) * 2.1;
        const ny = (r / (rows - 1) - 0.5) * 1.75;
        const idx = r * cols + c;
        particles.push({
          baseX: nx,
          baseY: ny,
          baseZ: ((idx % 5) - 2) * 0.14,
          dx: 0,
          dy: 0,
          vx: 0,
          vy: 0,
          hueIndex: idx % 3,
          isAccent: idx % 7 === 0,
        });
      }
    }

    // Background particle wordmark ("JONIBEK") directly on the background canvas
    let wordParticles: WordParticle[] = [];

    const sampleBackgroundWord = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      const offscreen = document.createElement('canvas');
      offscreen.width = width;
      offscreen.height = height;
      const octx = offscreen.getContext('2d');
      if (!octx) return;

      const fontSize = Math.max(54, Math.min(210, Math.floor(width * 0.145)));
      octx.clearRect(0, 0, width, height);
      octx.fillStyle = '#ffffff';
      octx.textAlign = 'center';
      octx.textBaseline = 'middle';
      octx.font = `800 ${fontSize}px "Outfit", "Plus Jakarta Sans", system-ui, sans-serif`;
      octx.fillText('JONIBEK', width / 2, height * 0.5);

      const data = octx.getImageData(0, 0, width, height).data;
      const step = width < 640 ? 5 : 6;
      const nextWord: WordParticle[] = [];

      for (let y = 0; y < height; y += step) {
        for (let x = 0; x < width; x += step) {
          if (data[(y * width + x) * 4 + 3] > 128) {
            const idx = nextWord.length;
            const angle = Math.random() * Math.PI * 2;
            const spread = prefersReducedMotion ? 0 : 40 + Math.random() * 100;
            nextWord.push({
              x: x + Math.cos(angle) * spread,
              y: y + Math.sin(angle) * spread,
              tx: x,
              ty: y,
              vx: 0,
              vy: 0,
              size: width < 640 ? 1.55 : 1.9 + (idx % 3) * 0.3,
              phase: x * 0.018 + y * 0.022,
              hueIndex: Math.floor((x / Math.max(1, width)) * 3) % 3,
            });
          }
        }
      }

      wordParticles = nextWord;
    };

    const initWordmark = async () => {
      try {
        if (document.fonts && document.fonts.ready) {
          await document.fonts.ready;
        }
      } catch {
        // Ignore font ready fallback
      }
      sampleBackgroundWord();
    };

    initWordmark();

    const comets: ShootingComet[] = [];
    const shockwaves: Shockwave[] = [];
    let frameCounter = 0;
    let time = 0;

    const spawnComet = () => {
      const fromLeft = Math.random() > 0.35;
      comets.push({
        x: fromLeft ? -40 : Math.random() * width,
        y: fromLeft ? Math.random() * height * 0.65 : -30,
        vx: 5.0 + Math.random() * 3.5,
        vy: 1.9 + Math.random() * 2.1,
        length: 100 + Math.random() * 75,
        alpha: 0.9,
      });
    };

    const handleResize = () => {
      sampleBackgroundWord();
    };

    const handleScroll = () => {
      scrollY = window.scrollY || 0;
    };

    const handleMouseMove = (e: MouseEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;

      cursorPos.tx = e.clientX;
      cursorPos.ty = e.clientY;

      const target = e.target as HTMLElement | null;
      const isInteractive = Boolean(
        target?.closest('a, button, input, select, textarea, [role="tab"]')
      );
      cursorPos.targetScale = isInteractive ? 1.7 : 1;

      if (spotlightRef.current && !prefersReducedMotion) {
        spotlightRef.current.style.transform = `translate3d(${e.clientX - 260}px, ${e.clientY - 260}px, 0)`;
        spotlightRef.current.style.opacity = '1';
      }
      if (cursorDotRef.current && hasFinePointer && !prefersReducedMotion) {
        cursorDotRef.current.style.transform = `translate3d(${e.clientX - 3}px, ${e.clientY - 3}px, 0)`;
        cursorDotRef.current.style.opacity = '1';
      }
      if (cursorRingRef.current && hasFinePointer && !prefersReducedMotion) {
        cursorRingRef.current.style.opacity = '1';
      }
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        pointer.x = e.touches[0].clientX;
        pointer.y = e.touches[0].clientY;
        pointer.active = true;
      }
    };

    const handleMouseLeave = () => {
      pointer.active = false;
      pointer.x = -9999;
      pointer.y = -9999;
      if (spotlightRef.current) spotlightRef.current.style.opacity = '0';
      if (cursorRingRef.current) cursorRingRef.current.style.opacity = '0';
      if (cursorDotRef.current) cursorDotRef.current.style.opacity = '0';
    };

    const handleClick = (e: MouseEvent) => {
      if (prefersReducedMotion) return;
      shockwaves.push({
        x: e.clientX,
        y: e.clientY,
        radius: 8,
        maxRadius: 220,
        alpha: 0.78,
      });
      cursorPos.scale = 0.75;

      // Also scatter background JONIBEK wordmark particles near click
      for (const wp of wordParticles) {
        const dx = wp.x - e.clientX;
        const dy = wp.y - e.clientY;
        const dist = Math.hypot(dx, dy);
        if (dist < 190 && dist > 0.5) {
          const force = (1 - dist / 190) * 16;
          wp.vx += (dx / dist) * force;
          wp.vy += (dy / dist) * force;
        }
      }
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: true });
    window.addEventListener('mouseleave', handleMouseLeave);
    window.addEventListener('click', handleClick, { passive: true });

    const drawFrame = () => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);
      const isDark = theme === 'dark';
      frameCounter += 1;
      time += 0.016;

      if (hasFinePointer && !prefersReducedMotion && cursorRingRef.current) {
        cursorPos.x += (cursorPos.tx - cursorPos.x) * 0.16;
        cursorPos.y += (cursorPos.ty - cursorPos.y) * 0.16;
        cursorPos.scale += (cursorPos.targetScale - cursorPos.scale) * 0.18;
        cursorRingRef.current.style.transform = `translate3d(${cursorPos.x - 18}px, ${cursorPos.y - 18}px, 0) scale(${cursorPos.scale.toFixed(3)})`;
      }

      if (!prefersReducedMotion && frameCounter % 130 === 35 && comets.length < 4) {
        spawnComet();
      }

      const palette = isDark
        ? ['34, 211, 238', '96, 165, 250', '192, 132, 252']
        : ['37, 99, 235', '6, 182, 212', '124, 58, 237'];

      // 3D Camera + Parallax tilt
      const camYaw = pointer.active
        ? (pointer.x / width - 0.5) * 0.22 + Math.sin(time * 0.35) * 0.08
        : Math.sin(time * 0.35) * 0.1;
      const camPitch = pointer.active
        ? (pointer.y / height - 0.5) * -0.18 + Math.cos(time * 0.28) * 0.06
        : Math.cos(time * 0.28) * 0.07;

      const cosY = Math.cos(camYaw);
      const sinY = Math.sin(camYaw);
      const cosX = Math.cos(camPitch);
      const sinX = Math.sin(camPitch);

      const fov = 720;
      const spreadX = width * 0.56;
      const spreadY = height * 0.52;
      const scrollPhase = scrollY * 0.0022;

      const projected: { x: number; y: number; z: number; scale: number; p: Particle3D }[] = [];

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        const waveZ =
          Math.sin(p.baseX * 2.4 + time * 1.15 + scrollPhase) * 0.28 +
          Math.cos(p.baseY * 2.6 - time * 0.95) * 0.24;

        const wx = p.baseX * spreadX;
        const wy = p.baseY * spreadY;
        const wz = (p.baseZ + waveZ) * 280;

        const rx = wx * cosY - wz * sinY;
        const rz1 = wx * sinY + wz * cosY;
        const ry = wy * cosX - rz1 * sinX;
        const rz = wy * sinX + rz1 * cosX + 520;

        const scale = fov / Math.max(160, rz);
        const sx = width * 0.5 + rx * scale;
        const sy = height * 0.5 + ry * scale;

        if (!prefersReducedMotion) {
          if (pointer.active) {
            const diffX = sx + p.dx - pointer.x;
            const diffY = sy + p.dy - pointer.y;
            const dist = Math.hypot(diffX, diffY);
            const repulseRadius = 190;
            if (dist > 0.5 && dist < repulseRadius) {
              const falloff = Math.pow(1 - dist / repulseRadius, 2);
              const force = falloff * 13.5;
              p.vx += (diffX / dist) * force;
              p.vy += (diffY / dist) * force;
            }
          }

          for (const sw of shockwaves) {
            const diffX = sx + p.dx - sw.x;
            const diffY = sy + p.dy - sw.y;
            const dist = Math.hypot(diffX, diffY);
            if (Math.abs(dist - sw.radius) < 44 && dist > 1) {
              p.vx += (diffX / dist) * 2.6;
              p.vy += (diffY / dist) * 2.6;
            }
          }

          p.vx = (p.vx - p.dx * 0.085) * 0.82;
          p.vy = (p.vy - p.dy * 0.085) * 0.82;
          p.dx += p.vx;
          p.dy += p.vy;
        }

        projected.push({ x: sx + p.dx, y: sy + p.dy, z: rz, scale, p });
      }

      // 3D Lattice wireframe lines
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const idx = r * cols + c;
          const a = projected[idx];
          const neighbors = [
            c + 1 < cols ? projected[idx + 1] : null,
            r + 1 < rows ? projected[idx + cols] : null,
          ];

          for (const b of neighbors) {
            if (!b) continue;
            const avgScale = (a.scale + b.scale) * 0.5;
            const dist = Math.hypot(a.x - b.x, a.y - b.y);
            if (dist > 260) continue;
            const displacementBoost = Math.min(
              0.28,
              (Math.hypot(a.p.dx, a.p.dy) + Math.hypot(b.p.dx, b.p.dy)) * 0.004
            );
            const alpha = Math.min(0.5, avgScale * (isDark ? 0.14 : 0.1) + displacementBoost);
            ctx.strokeStyle = `rgba(${palette[a.p.hueIndex]}, ${alpha.toFixed(3)})`;
            ctx.lineWidth = Math.max(0.6, avgScale * 0.85);
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      // 3D Lattice nodes
      for (const node of projected) {
        const rgb = palette[node.p.hueIndex];
        const displacement = Math.hypot(node.p.dx, node.p.dy);
        const radius = Math.max(
          1.1,
          node.scale * (node.p.isAccent ? 3.0 : 2.0) + Math.min(2.0, displacement * 0.03)
        );
        const alpha = Math.min(0.88, node.scale * (isDark ? 0.58 : 0.36) + displacement * 0.006);

        if (node.p.isAccent || displacement > 12) {
          ctx.fillStyle = `rgba(${rgb}, ${(alpha * 0.24).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(node.x, node.y, radius * 3.0, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.fillStyle = `rgba(${rgb}, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(node.x, node.y, radius, 0, Math.PI * 2);
        ctx.fill();
      }

      // Background Animated Particle Wordmark ("JONIBEK") with Elastic Cursor Repulsion
      const wordRepulseRadius = width < 640 ? 95 : 135;
      const wordParallaxY = -Math.min(120, scrollY * 0.12);
      const wordParallaxX = pointer.active ? (pointer.x / width - 0.5) * -18 : 0;

      for (let i = 0; i < wordParticles.length; i++) {
        const wp = wordParticles[i];

        if (!prefersReducedMotion) {
          const breathX = Math.sin(time * 1.45 + wp.phase) * 1.5 + wordParallaxX;
          const breathY = Math.cos(time * 1.65 + wp.phase) * 1.7 + wordParallaxY;
          const targetX = wp.tx + breathX;
          const targetY = wp.ty + breathY;

          if (pointer.active) {
            const dx = wp.x - pointer.x;
            const dy = wp.y - pointer.y;
            const dist = Math.hypot(dx, dy);
            if (dist > 0.5 && dist < wordRepulseRadius) {
              const force = Math.pow(1 - dist / wordRepulseRadius, 2) * 15;
              wp.vx += (dx / dist) * force;
              wp.vy += (dy / dist) * force;
            }
          }

          wp.vx = (wp.vx + (targetX - wp.x) * 0.095) * 0.79;
          wp.vy = (wp.vy + (targetY - wp.y) * 0.095) * 0.79;
          wp.x += wp.vx;
          wp.y += wp.vy;
        }

        const rgb = palette[wp.hueIndex];
        const energy = Math.min(1, Math.hypot(wp.vx, wp.vy) * 0.09);
        const alpha = (isDark ? 0.34 : 0.22) + energy * 0.45;
        ctx.fillStyle = `rgba(${rgb}, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(wp.x, wp.y, wp.size + energy * 0.8, 0, Math.PI * 2);
        ctx.fill();
      }

      // Shooting neon comets
      for (let i = comets.length - 1; i >= 0; i--) {
        const c = comets[i];
        c.x += c.vx;
        c.y += c.vy;
        c.alpha -= 0.006;

        if (c.alpha <= 0 || c.x > width + 160 || c.y > height + 160) {
          comets.splice(i, 1);
          continue;
        }

        const speed = Math.hypot(c.vx, c.vy);
        const tailX = c.x - (c.vx / speed) * c.length;
        const tailY = c.y - (c.vy / speed) * c.length;
        const grad = ctx.createLinearGradient(tailX, tailY, c.x, c.y);
        const headColor = isDark
          ? `rgba(34, 211, 238, ${c.alpha.toFixed(2)})`
          : `rgba(37, 99, 235, ${(c.alpha * 0.72).toFixed(2)})`;
        grad.addColorStop(0, 'rgba(34, 211, 238, 0)');
        grad.addColorStop(1, headColor);

        ctx.strokeStyle = grad;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(tailX, tailY);
        ctx.lineTo(c.x, c.y);
        ctx.stroke();

        ctx.fillStyle = headColor;
        ctx.beginPath();
        ctx.arc(c.x, c.y, 2.4, 0, Math.PI * 2);
        ctx.fill();
      }

      // Expanding neon shockwaves on click
      for (let i = shockwaves.length - 1; i >= 0; i--) {
        const sw = shockwaves[i];
        sw.radius += 5.2;
        sw.alpha -= 0.022;
        if (sw.alpha <= 0 || sw.radius > sw.maxRadius) {
          shockwaves.splice(i, 1);
          continue;
        }
        ctx.strokeStyle = isDark
          ? `rgba(34, 211, 238, ${sw.alpha.toFixed(2)})`
          : `rgba(37, 99, 235, ${(sw.alpha * 0.65).toFixed(2)})`;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.arc(sw.x, sw.y, sw.radius, 0, Math.PI * 2);
        ctx.stroke();
      }

      if (!prefersReducedMotion) {
        animId = window.requestAnimationFrame(drawFrame);
      }
    };

    drawFrame();

    return () => {
      window.cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('click', handleClick);
    };
  }, [theme]);

  return (
    <>
      <div
        aria-hidden="true"
        className="fixed inset-0 z-0 pointer-events-none overflow-hidden select-none"
      >
        <div className="absolute inset-0 bg-tech-grid [mask-image:radial-gradient(ellipse_at_center,black_42%,transparent_90%)]" />
        <div className="bg-aurora-ribbon absolute -top-24 -left-1/4 w-[150%] h-64 rounded-full bg-gradient-to-r from-blue-500/14 via-cyan-400/20 to-violet-500/14 dark:from-blue-600/18 dark:via-cyan-400/22 dark:to-violet-600/18 blur-3xl" />

        <div className="bg-orb-1 absolute -top-32 -left-24 w-[440px] h-[440px] sm:w-[580px] sm:h-[580px] rounded-full bg-cyan-400/18 dark:bg-cyan-500/18 blur-3xl" />
        <div className="bg-orb-2 absolute top-1/3 -right-28 w-[420px] h-[420px] sm:w-[540px] sm:h-[540px] rounded-full bg-blue-500/16 dark:bg-blue-600/18 blur-3xl" />
        <div className="bg-orb-1 absolute -bottom-36 left-1/3 w-[400px] h-[400px] sm:w-[500px] sm:h-[500px] rounded-full bg-violet-500/14 dark:bg-violet-600/16 blur-3xl" />

        <div className="bg-orbit-ring absolute top-1/2 left-1/2 w-[780px] h-[780px] rounded-full border border-cyan-500/12 dark:border-cyan-400/12" />
        <div className="bg-orbit-ring absolute top-1/2 left-1/2 w-[540px] h-[540px] rounded-full border border-dashed border-violet-500/12 dark:border-violet-400/14 [animation-direction:reverse]" />

        <div
          ref={spotlightRef}
          className="absolute top-0 left-0 w-[520px] h-[520px] rounded-full bg-radial from-cyan-400/20 via-blue-500/10 to-transparent dark:from-cyan-400/22 dark:via-violet-500/12 dark:to-transparent blur-2xl opacity-0 transition-opacity duration-300"
        />

        <div className="bg-scan-beam absolute inset-x-0 h-[1.5px] bg-gradient-to-r from-transparent via-cyan-400/65 dark:via-cyan-400/85 to-transparent shadow-[0_0_20px_2px_rgba(34,211,238,0.36)]" />

        <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
      </div>

      <div
        ref={cursorRingRef}
        aria-hidden="true"
        className="hidden md:block fixed top-0 left-0 z-50 w-9 h-9 rounded-full border border-blue-600/60 dark:border-cyan-400/75 shadow-[0_0_14px_rgba(34,211,238,0.35)] pointer-events-none opacity-0 transition-opacity duration-200 will-change-transform"
      />
      <div
        ref={cursorDotRef}
        aria-hidden="true"
        className="hidden md:block fixed top-0 left-0 z-50 w-1.5 h-1.5 rounded-full bg-blue-600 dark:bg-cyan-400 pointer-events-none opacity-0 transition-opacity duration-200 will-change-transform"
      />
    </>
  );
};
