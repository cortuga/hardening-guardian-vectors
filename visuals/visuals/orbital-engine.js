// Standalone 3D-projected deep-space orbital starfield & telemetry arc canvas engine.
// Automatically adapts to viewport size and pauses kinetic frames under prefers-reduced-motion.

export function initOrbitalEngine(canvasEl) {
  if (!canvasEl) return { destroy() {} };
  const ctx = canvasEl.getContext('2d');
  if (!ctx) return { destroy() {} };

  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let width = 0;
  let height = 0;
  let dpr = 1;
  let rafId = null;
  let pointerX = 0;
  let pointerY = 0;
  let tick = 0;

  // Deterministic pseudo-random stars & orbital nodes so frames render cleanly without jitter.
  const starCount = 135;
  const stars = Array.from({ length: starCount }, (_, idx) => {
    const seedA = Math.sin((idx + 1) * 12.9898) * 43758.5453;
    const seedB = Math.sin((idx + 1) * 78.233) * 24634.6345;
    const seedC = Math.sin((idx + 1) * 39.425) * 19531.1234;
    const frac = (n) => n - Math.floor(n);
    return {
      x: frac(seedA),
      y: frac(seedB),
      z: 0.25 + frac(seedC) * 0.85,
      r: 0.65 + frac(seedA + seedC) * 1.65,
      hue: idx % 5 === 0 ? '56, 189, 248' : idx % 7 === 0 ? '129, 140, 248' : '226, 232, 240',
    };
  });

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvasEl.width = Math.floor(width * dpr);
    canvasEl.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function onMouseMove(e) {
    if (!width || !height) return;
    pointerX = (e.clientX / width - 0.5) * 22;
    pointerY = (e.clientY / height - 0.5) * 18;
  }

  function drawFrame() {
    ctx.clearRect(0, 0, width, height);

    // Subtle deep orbital nebula glow behind orbital ellipses.
    const cx = width * 0.72 + pointerX * 0.35;
    const cy = height * 0.28 + pointerY * 0.35;
    const nebula = ctx.createRadialGradient(cx, cy, 10, cx, cy, Math.max(width, height) * 0.42);
    nebula.addColorStop(0, 'rgba(56, 189, 248, 0.12)');
    nebula.addColorStop(0.55, 'rgba(129, 140, 248, 0.06)');
    nebula.addColorStop(1, 'rgba(3, 7, 18, 0)');
    ctx.fillStyle = nebula;
    ctx.fillRect(0, 0, width, height);

    // Render parallax starfield.
    for (let i = 0; i < stars.length; i++) {
      const s = stars[i];
      const sx = ((s.x * width + tick * 0.07 * s.z - pointerX * s.z) % width + width) % width;
      const sy = ((s.y * height - pointerY * s.z) % height + height) % height;
      const twinkle = 0.38 + 0.42 * Math.sin(tick * 0.018 + i);
      ctx.beginPath();
      ctx.arc(sx, sy, s.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${s.hue}, ${twinkle.toFixed(3)})`;
      ctx.fill();
    }

    // Draw dual tilted orbital rings centered in hero upper-right space.
    const ringRadiusX = Math.min(width, height) * 0.34;
    const ringRadiusY = ringRadiusX * 0.36;

    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(-0.34);
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.20)';
    ctx.lineWidth = 1.25;
    ctx.beginPath();
    ctx.ellipse(0, 0, ringRadiusX, ringRadiusY, 0, 0, Math.PI * 2);
    ctx.stroke();

    // Moving satellite node along primary orbit.
    const angle1 = tick * 0.008;
    const satX1 = Math.cos(angle1) * ringRadiusX;
    const satY1 = Math.sin(angle1) * ringRadiusY;
    ctx.beginPath();
    ctx.arc(satX1, satY1, 3.6, 0, Math.PI * 2);
    ctx.fillStyle = '#00e5ff';
    ctx.fill();

    // Secondary crossing orbit ring.
    ctx.rotate(0.72);
    ctx.strokeStyle = 'rgba(129, 140, 248, 0.18)';
    ctx.beginPath();
    ctx.ellipse(0, 0, ringRadiusX * 0.78, ringRadiusY * 0.88, 0, 0, Math.PI * 2);
    ctx.stroke();

    const angle2 = -tick * 0.011 + 1.4;
    const satX2 = Math.cos(angle2) * (ringRadiusX * 0.78);
    const satY2 = Math.sin(angle2) * (ringRadiusY * 0.88);
    ctx.beginPath();
    ctx.arc(satX2, satY2, 3.0, 0, Math.PI * 2);
    ctx.fillStyle = '#a855f7';
    ctx.fill();
    ctx.restore();
  }

  function loop() {
    tick += 1;
    drawFrame();
    if (!reducedMotion) {
      rafId = window.requestAnimationFrame(loop);
    }
  }

  resize();
  window.addEventListener('resize', resize);
  window.addEventListener('mousemove', onMouseMove, { passive: true });
  drawFrame();
  if (!reducedMotion) {
    rafId = window.requestAnimationFrame(loop);
  }

  return {
    destroy() {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMouseMove);
    },
  };
}
