"use client";

import { useEffect, useRef } from "react";

interface Node {
  x: number;
  y: number;
  vx: number;
  vy: number;
  label: string;
  size: number;
  pulse: number;
  pulseSpeed: number;
}

const NODE_LABELS = ["AI", "Vision", "IoT", "SW", "Mech", "ML", "RPA", "IIoT"];

export default function HeroVisualization() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number>(0);
  const nodesRef = useRef<Node[]>([]);
  const timeRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width * window.devicePixelRatio;
      canvas.height = rect.height * window.devicePixelRatio;
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
    };

    resize();

    const W = () => canvas.getBoundingClientRect().width;
    const H = () => canvas.getBoundingClientRect().height;

    // Initialize orbital nodes
    const initNodes = () => {
      const w = W();
      const h = H();
      const cx = w / 2;
      const cy = h / 2;
      const baseRadius = Math.min(w, h) * 0.35;

      nodesRef.current = NODE_LABELS.map((label, i) => {
        const angle = (i / NODE_LABELS.length) * Math.PI * 2;
        const radiusVariance = baseRadius * (0.85 + Math.random() * 0.3);
        return {
          x: cx + Math.cos(angle) * radiusVariance,
          y: cy + Math.sin(angle) * radiusVariance,
          vx: (Math.random() - 0.5) * 0.15,
          vy: (Math.random() - 0.5) * 0.15,
          label,
          size: label === "AI" || label === "ML" ? 9 : 7,
          pulse: Math.random() * Math.PI * 2,
          pulseSpeed: 0.02 + Math.random() * 0.02,
        };
      });
    };

    initNodes();

      let isVisible = true;
      const observer = new IntersectionObserver(
        ([entry]) => {
          isVisible = entry.isIntersecting;
          if (isVisible) {
            cancelAnimationFrame(rafRef.current);
            rafRef.current = requestAnimationFrame(draw);
          } else {
            cancelAnimationFrame(rafRef.current);
          }
        },
        { threshold: 0.05 }
      );

      observer.observe(canvas);

      const draw = () => {
        if (!isVisible) return;
        const w = W();
      const h = H();
      const cx = w / 2;
      const cy = h / 2;

      ctx.clearRect(0, 0, w, h);
      timeRef.current += 0.008;
      const t = timeRef.current;

      // ── Orbital rings ────────────────────────────────
      const orbits = [
        { r: Math.min(w, h) * 0.16, speed: 0.004, opacity: 0.12 },
        { r: Math.min(w, h) * 0.28, speed: -0.003, opacity: 0.08 },
        { r: Math.min(w, h) * 0.42, speed: 0.002, opacity: 0.06 },
      ];

      orbits.forEach(({ r, speed, opacity }) => {
        const phase = t * speed * 100;
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(phase);

        // Dashed ellipse
        ctx.setLineDash([4, 16]);
        ctx.strokeStyle = `rgba(56, 189, 248, ${opacity})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.ellipse(0, 0, r, r * 0.38, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.restore();
      });

      // ── Solid large orbit ─────────────────────────────
      ctx.beginPath();
      ctx.strokeStyle = "rgba(56, 189, 248, 0.05)";
      ctx.lineWidth = 1;
      ctx.arc(cx, cy, Math.min(w, h) * 0.35, 0, Math.PI * 2);
      ctx.stroke();

      // ── Update nodes ─────────────────────────────────
      const maxR = Math.min(w, h) * 0.44;
      nodesRef.current.forEach((node) => {
        const dx = node.x - cx;
        const dy = node.y - cy;
        const dist = Math.sqrt(dx * dx + dy * dy);

        // Gentle orbital drift
        const orbitAngle = Math.atan2(dy, dx) + 0.003;
        const targetDist = Math.min(w, h) * (0.31 + 0.09 * Math.sin(t + node.pulse));
        node.x += (cx + Math.cos(orbitAngle) * targetDist - node.x) * 0.005;
        node.y += (cy + Math.sin(orbitAngle) * targetDist - node.y) * 0.005;

        // Keep in bounds
        if (dist > maxR) {
          node.x = cx + (dx / dist) * maxR * 0.9;
          node.y = cy + (dy / dist) * maxR * 0.9;
        }

        node.pulse += node.pulseSpeed;
      });

      // ── Connection lines between nodes ───────────────
      const nodes = nodesRef.current;
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const maxDist = Math.min(w, h) * 0.4;

          if (dist < maxDist) {
            const alpha = (1 - dist / maxDist) * 0.15;
            ctx.beginPath();
            ctx.strokeStyle = `rgba(56, 189, 248, ${alpha})`;
            ctx.lineWidth = 1;
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.stroke();
          }
        }
      }

      // ── Lines from center to nodes ───────────────────
      nodes.forEach((node) => {
        const dx = node.x - cx;
        const dy = node.y - cy;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const alpha = 0.07 + 0.03 * Math.sin(t * 2 + node.pulse);

        const grad = ctx.createLinearGradient(cx, cy, node.x, node.y);
        grad.addColorStop(0, `rgba(56, 189, 248, ${alpha * 1.5})`);
        grad.addColorStop(1, `rgba(56, 189, 248, 0)`);

        ctx.beginPath();
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1;
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + (dx / dist) * dist * 0.85, cy + (dy / dist) * dist * 0.85);
        ctx.stroke();
      });

      // ── Draw nodes ───────────────────────────────────
      nodes.forEach((node) => {
        const pulseFactor = 0.8 + 0.2 * Math.sin(node.pulse + t * 3);
        const r = node.size * pulseFactor;

        // Glow
        const glow = ctx.createRadialGradient(node.x, node.y, 0, node.x, node.y, r * 4);
        glow.addColorStop(0, "rgba(56, 189, 248, 0.15)");
        glow.addColorStop(1, "rgba(56, 189, 248, 0)");
        ctx.beginPath();
        ctx.fillStyle = glow;
        ctx.arc(node.x, node.y, r * 4, 0, Math.PI * 2);
        ctx.fill();

        // Ring
        ctx.beginPath();
        ctx.strokeStyle = `rgba(56, 189, 248, ${0.4 + 0.2 * Math.sin(node.pulse)})`;
        ctx.lineWidth = 1;
        ctx.arc(node.x, node.y, r + 3, 0, Math.PI * 2);
        ctx.stroke();

        // Core
        const coreGrad = ctx.createRadialGradient(
          node.x - r * 0.3, node.y - r * 0.3, 0,
          node.x, node.y, r
        );
        coreGrad.addColorStop(0, "rgba(125, 211, 252, 0.95)");
        coreGrad.addColorStop(1, "rgba(56, 189, 248, 0.6)");
        ctx.beginPath();
        ctx.fillStyle = coreGrad;
        ctx.arc(node.x, node.y, r, 0, Math.PI * 2);
        ctx.fill();

        // Label
        ctx.fillStyle = "rgba(255, 255, 255, 0.8)";
        ctx.font = `500 ${node.size > 7 ? "9" : "8"}px 'Inter', system-ui, sans-serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(node.label, node.x, node.y + r + 10);
      });

      // ── Central engineering core ──────────────────────
      const coreR = Math.min(w, h) * 0.08;
      const corePulse = 0.9 + 0.1 * Math.sin(t * 2);

      // Outer glow rings
      [coreR * 2.5, coreR * 1.8, coreR * 1.3].forEach((radius, i) => {
        const alpha = [0.03, 0.05, 0.07][i];
        ctx.beginPath();
        ctx.strokeStyle = `rgba(56, 189, 248, ${alpha})`;
        ctx.lineWidth = 1;
        ctx.arc(cx, cy, radius * corePulse, 0, Math.PI * 2);
        ctx.stroke();
      });

      // Core fill
      const coreGrad = ctx.createRadialGradient(cx - coreR * 0.3, cy - coreR * 0.3, 0, cx, cy, coreR);
      coreGrad.addColorStop(0, "rgba(125, 211, 252, 0.95)");
      coreGrad.addColorStop(0.5, "rgba(56, 189, 248, 0.85)");
      coreGrad.addColorStop(1, "rgba(2, 132, 199, 0.7)");
      ctx.beginPath();
      ctx.fillStyle = coreGrad;
      ctx.arc(cx, cy, coreR * corePulse, 0, Math.PI * 2);
      ctx.fill();

      // Core ring
      ctx.beginPath();
      ctx.strokeStyle = "rgba(125, 211, 252, 0.5)";
      ctx.lineWidth = 1.5;
      ctx.arc(cx, cy, coreR * corePulse + 4, 0, Math.PI * 2);
      ctx.stroke();

      // Core label
      const baseFontSize = Math.max(9, Math.round(coreR * 0.38));
      ctx.fillStyle = "rgba(255, 255, 255, 0.95)";
      ctx.font = `700 ${baseFontSize}px 'Inter', system-ui, sans-serif`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("LEAGUE", cx, cy - baseFontSize * 0.55);

      ctx.fillStyle = "rgba(255, 255, 255, 0.75)";
      ctx.font = `600 ${Math.max(7, Math.round(baseFontSize * 0.65))}px 'Inter', system-ui, sans-serif`;
      ctx.fillText("CONSULTANCY", cx, cy + baseFontSize * 0.65);

      rafRef.current = requestAnimationFrame(draw);
    };

    draw();

    const handleResize = () => {
      resize();
      initNodes();
    };

    window.addEventListener("resize", handleResize);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="w-full h-full"
      aria-label="Interactive engineering disciplines visualization showing interconnected nodes representing AI, Vision, IoT, Software, Mechanical engineering and more"
      role="img"
    />
  );
}
