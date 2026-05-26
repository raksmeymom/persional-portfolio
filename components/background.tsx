"use client";

import React, { useEffect, useRef } from "react";

export default function Background() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);

    // Floating particles
    const particles: {
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
      opacity: number;
      color: string;
    }[] = [];

    const colors = ["rgba(0,208,178,", "rgba(0,150,255,", "rgba(100,80,255,"];

    for (let i = 0; i < 60; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        size: Math.random() * 2 + 0.5,
        opacity: Math.random() * 0.5 + 0.1,
        color: colors[Math.floor(Math.random() * colors.length)],
      });
    }

    // Grid lines
    const drawGrid = () => {
      ctx.strokeStyle = "rgba(0,208,178,0.04)";
      ctx.lineWidth = 1;
      const spacing = 60;
      for (let x = 0; x < canvas.width; x += spacing) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
        ctx.stroke();
      }
      for (let y = 0; y < canvas.height; y += spacing) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        ctx.stroke();
      }
    };

    let animFrame: number;
    let time = 0;

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      time += 0.005;

      // Draw grid
      drawGrid();

      // Draw connecting lines between close particles
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(0,208,178,${0.08 * (1 - dist / 120)})`;
            ctx.lineWidth = 0.5;
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }

      // Draw & move particles
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `${p.color}${p.opacity})`;
        ctx.fill();
      });

      // Pulsing orbs
      const orbs = [
        {
          x: canvas.width * 0.15,
          y: canvas.height * 0.2,
          r: 180,
          color: "rgba(0,208,178,",
        },
        {
          x: canvas.width * 0.85,
          y: canvas.height * 0.75,
          r: 220,
          color: "rgba(0,100,255,",
        },
        {
          x: canvas.width * 0.5,
          y: canvas.height * 0.5,
          r: 150,
          color: "rgba(120,80,255,",
        },
      ];

      orbs.forEach((orb, i) => {
        const pulse = Math.sin(time + i * 2) * 0.015 + 0.03;
        const gradient = ctx.createRadialGradient(
          orb.x,
          orb.y,
          0,
          orb.x,
          orb.y,
          orb.r,
        );
        gradient.addColorStop(0, `${orb.color}${pulse})`);
        gradient.addColorStop(1, `${orb.color}0)`);
        ctx.beginPath();
        ctx.arc(orb.x, orb.y, orb.r, 0, Math.PI * 2);
        ctx.fillStyle = gradient;
        ctx.fill();
      });

      // Scanning line
      const scanY = ((time * 60) % (canvas.height + 100)) - 50;
      const scanGrad = ctx.createLinearGradient(0, scanY - 20, 0, scanY + 20);
      scanGrad.addColorStop(0, "rgba(0,208,178,0)");
      scanGrad.addColorStop(0.5, "rgba(0,208,178,0.04)");
      scanGrad.addColorStop(1, "rgba(0,208,178,0)");
      ctx.fillStyle = scanGrad;
      ctx.fillRect(0, scanY - 20, canvas.width, 40);

      animFrame = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animFrame);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden" aria-hidden>
      {/* Canvas for particle animation */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

      {/* CSS blob animations layered on top */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Blob 1 */}
        <div
          className="absolute rounded-full blur-3xl opacity-10 animate-pulse"
          style={{
            width: "500px",
            height: "500px",
            top: "-100px",
            left: "-100px",
            background:
              "radial-gradient(circle, rgba(0,208,178,0.8), transparent)",
            animationDuration: "4s",
          }}
        />
        {/* Blob 2 */}
        <div
          className="absolute rounded-full blur-3xl opacity-10 animate-pulse"
          style={{
            width: "600px",
            height: "600px",
            bottom: "-150px",
            right: "-150px",
            background:
              "radial-gradient(circle, rgba(0,100,255,0.8), transparent)",
            animationDuration: "6s",
            animationDelay: "2s",
          }}
        />
        {/* Blob 3 — center */}
        <div
          className="absolute rounded-full blur-3xl opacity-5 animate-pulse"
          style={{
            width: "400px",
            height: "400px",
            top: "40%",
            left: "40%",
            transform: "translate(-50%, -50%)",
            background:
              "radial-gradient(circle, rgba(120,80,255,0.8), transparent)",
            animationDuration: "8s",
            animationDelay: "1s",
          }}
        />
      </div>

      {/* Vignette overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.4) 100%)",
        }}
      />
    </div>
  );
}
