import React, { useEffect, useRef } from "react";

export const AmbientBackground: React.FC = () => {
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let targetX = window.innerWidth / 2;
    let targetY = window.innerHeight / 3;
    let currentX = targetX;
    let currentY = targetY;
    let rafId = 0;

    const handleMouseMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
    };

    const animate = () => {
      currentX += (targetX - currentX) * 0.08;
      currentY += (targetY - currentY) * 0.08;
      if (glowRef.current) {
        glowRef.current.style.transform = `translate3d(${currentX - 280}px, ${currentY - 280}px, 0)`;
      }
      rafId = requestAnimationFrame(animate);
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    rafId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Smooth Damped Cursor Aura */}
      <div
        ref={glowRef}
        className="hidden md:block fixed top-0 left-0 w-[560px] h-[560px] rounded-full opacity-35 blur-[90px] will-change-transform"
        style={{
          background:
            "radial-gradient(circle, rgba(94,106,210,0.32) 0%, rgba(139,92,246,0.12) 40%, transparent 70%)",
        }}
      />

      {/* Ambient Floating Orbs */}
      <div className="absolute -top-24 -left-24 w-[480px] h-[480px] rounded-full bg-primary/15 blur-[120px] animate-orb-a" />
      <div className="absolute top-[42%] -right-32 w-[460px] h-[460px] rounded-full bg-purple-600/12 blur-[130px] animate-orb-b" />
      <div className="absolute bottom-[-120px] left-[25%] w-[420px] h-[420px] rounded-full bg-indigo-500/10 blur-[120px] animate-orb-a" />

      {/* Subtle Shooting Light Beams (Meteors) */}
      <span
        className="absolute top-0 left-[22%] w-[1.5px] h-28 bg-gradient-to-b from-transparent via-primary/70 to-white/90 rounded-full animate-meteor"
        style={{ animationDelay: "0s", animationDuration: "5.5s" }}
      />
      <span
        className="absolute top-0 left-[68%] w-[1.5px] h-32 bg-gradient-to-b from-transparent via-purple-400/70 to-white/90 rounded-full animate-meteor"
        style={{ animationDelay: "2.4s", animationDuration: "6.8s" }}
      />
      <span
        className="absolute top-[15%] left-[88%] w-[1px] h-24 bg-gradient-to-b from-transparent via-indigo-400/60 to-white/80 rounded-full animate-meteor"
        style={{ animationDelay: "4.1s", animationDuration: "6.2s" }}
      />
    </div>
  );
};
