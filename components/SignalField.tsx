"use client";

import { useEffect, useRef } from "react";

type Node = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  phase: number;
};

export function SignalField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const pointer = { x: 0.5, y: 0.5, active: false };
    let width = 0;
    let height = 0;
    let dpr = 1;
    let frame = 0;
    let nodes: Node[] = [];

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(rect.width, 1);
      height = Math.max(rect.height, 1);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.max(46, Math.min(96, Math.floor((width * height) / 9000)));
      nodes = Array.from({ length: count }, (_, index) => ({
        x: ((index * 89) % Math.max(width, 1)) + Math.random() * 24,
        y: ((index * 47) % Math.max(height, 1)) + Math.random() * 24,
        vx: (Math.random() - 0.5) * 0.22,
        vy: (Math.random() - 0.5) * 0.22,
        size: 0.8 + Math.random() * 1.8,
        phase: Math.random() * Math.PI * 2,
      }));
    };

    const onPointerMove = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = (event.clientX - rect.left) / rect.width;
      pointer.y = (event.clientY - rect.top) / rect.height;
      pointer.active = true;
    };

    const draw = (time: number) => {
      ctx.clearRect(0, 0, width, height);

      const px = pointer.x * width;
      const py = pointer.y * height;
      const pulse = (Math.sin(time * 0.002) + 1) * 0.5;

      ctx.fillStyle = "rgba(243, 240, 232, 0.05)";
      for (let gx = 0; gx < width; gx += 44) {
        for (let gy = 0; gy < height; gy += 44) {
          ctx.fillRect(gx, gy, 1, 1);
        }
      }

      nodes.forEach((node) => {
        if (!reduceMotion) {
          node.x += node.vx + Math.sin(time * 0.0007 + node.phase) * 0.06;
          node.y += node.vy + Math.cos(time * 0.0006 + node.phase) * 0.05;
        }
        if (node.x < -20) node.x = width + 20;
        if (node.x > width + 20) node.x = -20;
        if (node.y < -20) node.y = height + 20;
        if (node.y > height + 20) node.y = -20;
      });

      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const distance = Math.hypot(dx, dy);
          if (distance > 118) continue;
          const opacity = (1 - distance / 118) * 0.16;
          ctx.strokeStyle = `rgba(116, 240, 238, ${opacity})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }

      nodes.forEach((node) => {
        const distance = Math.hypot(node.x - px, node.y - py);
        const near = Math.max(0, 1 - distance / 190);
        ctx.fillStyle = `rgba(55, 215, 230, ${0.32 + near * 0.55})`;
        ctx.beginPath();
        ctx.arc(node.x + near * (node.x - px) * 0.018, node.y + near * (node.y - py) * 0.018, node.size + near * 1.8, 0, Math.PI * 2);
        ctx.fill();
      });

      ctx.strokeStyle = `rgba(55, 215, 230, ${0.18 + pulse * 0.18})`;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(px, py, 58 + pulse * 16, 0, Math.PI * 2);
      ctx.stroke();

      frame = requestAnimationFrame(draw);
    };

    resize();
    canvas.addEventListener("pointermove", onPointerMove);
    window.addEventListener("resize", resize);
    frame = requestAnimationFrame(draw);

    return () => {
      canvas.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(frame);
    };
  }, []);

  return <canvas ref={canvasRef} className="signal-field" aria-hidden="true" />;
}
