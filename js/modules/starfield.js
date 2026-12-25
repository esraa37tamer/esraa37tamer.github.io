/**
 * Interactive 3D-Depth Cosmic Starfield & Constellation Canvas
 * Reacts subtly to pointer parallax and respects prefers-reduced-motion.
 */
export function initStarfield(canvasId = "cosmos-canvas") {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;

  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  let width = 0;
  let height = 0;
  let particles = [];
  const mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };

  const PARTICLE_COUNT = 85;

  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  }

  function createParticles() {
    particles = Array.from({ length: PARTICLE_COUNT }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      z: Math.random() * 0.8 + 0.2,
      radius: Math.random() * 1.6 + 0.5,
      vx: (Math.random() - 0.5) * 0.22,
      vy: (Math.random() - 0.5) * 0.22,
      alpha: Math.random() * 0.55 + 0.25
    }));
  }

  function draw() {
    ctx.clearRect(0, 0, width, height);

    mouse.x += (mouse.targetX - mouse.x) * 0.05;
    mouse.y += (mouse.targetY - mouse.y) * 0.05;

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];

      if (!prefersReduced) {
        p.x += p.vx * p.z;
        p.y += p.vy * p.z;
      }

      if (p.x < 0) p.x = width;
      if (p.x > width) p.x = 0;
      if (p.y < 0) p.y = height;
      if (p.y > height) p.y = 0;

      const px = p.x + mouse.x * p.z * 28;
      const py = p.y + mouse.y * p.z * 28;

      ctx.beginPath();
      ctx.arc(px, py, p.radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(186, 230, 253, ${p.alpha})`;
      ctx.fill();

      // Subtle constellation links
      for (let j = i + 1; j < particles.length; j++) {
        const q = particles[j];
        const qx = q.x + mouse.x * q.z * 28;
        const qy = q.y + mouse.y * q.z * 28;
        const dx = px - qx;
        const dy = py - qy;
        const dist = Math.hypot(dx, dy);
        if (dist < 115) {
          ctx.beginPath();
          ctx.moveTo(px, py);
          ctx.lineTo(qx, qy);
          ctx.strokeStyle = `rgba(56, 189, 248, ${(1 - dist / 115) * 0.14})`;
          ctx.lineWidth = 0.7;
          ctx.stroke();
        }
      }
    }

    if (!prefersReduced) {
      requestAnimationFrame(draw);
    }
  }

  window.addEventListener("resize", () => {
    resize();
    createParticles();
    if (prefersReduced) draw();
  });

  window.addEventListener("pointermove", (e) => {
    mouse.targetX = (e.clientX / width - 0.5) * 2;
    mouse.targetY = (e.clientY / height - 0.5) * 2;
  });

  resize();
  createParticles();
  draw();
}
