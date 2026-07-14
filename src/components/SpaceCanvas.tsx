import React, { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  z: number; // Depth coordinate
  px: number;
  py: number;
  color: string;
  size: number;
  speed: number;
}

export default function SpaceCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0, isOver: false });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = 0;
    let height = 0;
    const particles: Particle[] = [];
    const maxParticles = 90;

    const colors = [
      "rgba(6, 182, 212, 0.6)", // Cyan
      "rgba(14, 165, 233, 0.4)", // Sky
      "rgba(168, 85, 247, 0.5)", // Purple
      "rgba(244, 63, 94, 0.3)", // Rose
    ];

    const initParticles = () => {
      particles.length = 0;
      for (let i = 0; i < maxParticles; i++) {
        particles.push({
          x: (Math.random() - 0.5) * width * 1.5,
          y: (Math.random() - 0.5) * height * 1.5,
          z: Math.random() * 1000 + 100, // Z depth
          px: 0,
          py: 0,
          color: colors[Math.floor(Math.random() * colors.length)],
          size: Math.random() * 1.5 + 0.5,
          speed: Math.random() * 1.2 + 0.3,
        });
      }
    };

    const resize = () => {
      if (!canvas || !containerRef.current) return;
      width = containerRef.current.clientWidth;
      height = containerRef.current.clientHeight;
      canvas.width = width;
      canvas.height = height;
      initParticles();
    };

    const resizeObserver = new ResizeObserver(() => {
      resize();
    });

    if (containerRef.current) {
      resizeObserver.observe(containerRef.current);
    }

    resize();

    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      // Calculate normalized mouse coords relative to center
      mouseRef.current.targetX = e.clientX - rect.left - width / 2;
      mouseRef.current.targetY = e.clientY - rect.top - height / 2;
      mouseRef.current.isOver = true;
    };

    const handleMouseLeave = () => {
      mouseRef.current.isOver = false;
    };

    let targetSpeedMultiplier = 1.0;
    let currentSpeedMultiplier = 1.0;
    let lastScrollY = typeof window !== "undefined" ? window.scrollY : 0;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const delta = Math.abs(currentScrollY - lastScrollY);
      // Boost speed multiplier based on scrolling intensity
      targetSpeedMultiplier = Math.min(22.0, 1.0 + delta * 0.18);
      lastScrollY = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("mousemove", handleMouseMove);
    containerRef.current.addEventListener("mouseleave", handleMouseLeave);

    const fov = 300; // Field of view for 3D projection

    const animate = () => {
      ctx.fillStyle = "rgba(2, 6, 23, 0.25)"; // Dark slate background trails
      ctx.fillRect(0, 0, width, height);

      // Damp speed multiplier for buttery smooth deceleration back to normal
      currentSpeedMultiplier += (targetSpeedMultiplier - currentSpeedMultiplier) * 0.1;
      targetSpeedMultiplier += (1.0 - targetSpeedMultiplier) * 0.08;

      // Damp mouse coordinates for buttery smooth transitions
      mouseRef.current.x += (mouseRef.current.targetX - mouseRef.current.x) * 0.05;
      mouseRef.current.y += (mouseRef.current.targetY - mouseRef.current.y) * 0.05;

      const centerX = width / 2;
      const centerY = height / 2;

      // Draw subtle orbital matrix guidelines
      ctx.strokeStyle = "rgba(6, 182, 212, 0.03)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(centerX, centerY, 150, 0, Math.PI * 2);
      ctx.arc(centerX, centerY, 300, 0, Math.PI * 2);
      ctx.stroke();

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        // Store previous depth coordinate to draw star streaks (motion blur)
        const prevZ = p.z;

        // Move particle forward in Z space
        p.z -= p.speed * currentSpeedMultiplier;

        // Reset if too close or gone past
        if (p.z <= 0) {
          p.z = 1000;
          p.x = (Math.random() - 0.5) * width * 1.5;
          p.y = (Math.random() - 0.5) * height * 1.5;
          continue;
        }

        // Apply mouse-warp gravity to coordinates
        let localX = p.x;
        let localY = p.y;

        if (mouseRef.current.isOver) {
          const dx = mouseRef.current.x;
          const dy = mouseRef.current.y;
          // Subtly warp coordinate layout depending on depth and cursor proximity
          localX += (dx * (1000 - p.z)) * 0.0003;
          localY += (dy * (1000 - p.z)) * 0.0003;
        }

        // Calculate 3D to 2D projection coordinates for current position
        const scale = fov / (fov + p.z);
        const projX = localX * scale + centerX;
        const projY = localY * scale + centerY;

        // Calculate projection for previous position
        const prevScale = fov / (fov + prevZ);
        const prevProjX = localX * prevScale + centerX;
        const prevProjY = localY * prevScale + centerY;

        // Dynamic size and opacity based on depth
        const depthOpacity = Math.max(0.1, (1000 - p.z) / 1000);
        const rSize = p.size * scale * 2.5;

        // Draw particle
        if (projX >= 0 && projX <= width && projY >= 0 && projY <= height) {
          ctx.fillStyle = p.color;
          ctx.globalAlpha = depthOpacity;

          if (currentSpeedMultiplier > 2.0) {
            // Draw warp-speed motion blur streak line
            ctx.strokeStyle = p.color;
            ctx.lineWidth = rSize;
            ctx.beginPath();
            ctx.moveTo(prevProjX, prevProjY);
            ctx.lineTo(projX, projY);
            ctx.stroke();
          } else {
            // Draw simple circle
            ctx.beginPath();
            ctx.arc(projX, projY, rSize, 0, Math.PI * 2);
            ctx.fill();
          }

          // Connect stars that are visually close together (dynamic constellation mesh)
          // Only do this when not warping heavily to save performance and maintain aesthetic
          if (currentSpeedMultiplier < 4.0) {
            for (let j = i + 1; j < particles.length; j++) {
              const p2 = particles[j];
              const p2Scale = fov / (fov + p2.z);
              const p2ProjX = p2.x * p2Scale + centerX;
              const p2ProjY = p2.y * p2Scale + centerY;

              const dist = Math.hypot(projX - p2ProjX, projY - p2ProjY);
              if (dist < 85) {
                ctx.strokeStyle = "rgba(6, 182, 212, 0.08)";
                ctx.lineWidth = 0.5 * (1 - dist / 85);
                ctx.beginPath();
                ctx.moveTo(projX, projY);
                ctx.lineTo(p2ProjX, p2ProjY);
                ctx.stroke();
              }
            }
          }
        }
      }

      ctx.globalAlpha = 1.0; // Reset
      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("mousemove", handleMouseMove);
      resizeObserver.disconnect();
    };
  }, []);

  return (
    <div ref={containerRef} className="absolute inset-0 w-full h-full pointer-events-none z-0 overflow-hidden">
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full block" />
    </div>
  );
}
