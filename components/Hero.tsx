import React, { useEffect, useState } from "react";
import { MagneticButton } from "./MotionPrimitives";

const ROLES = [
  "Frontend Developer",
  "React & Vue.js Engineer",
  "Flutter Mobile Developer",
  "AI-Powered UI Builder",
];

export const Hero: React.FC = () => {
  const [tilt, setTilt] = useState({ rotateX: 8, rotateY: -12, rotateZ: 1.5, glareX: 30, glareY: 20 });
  const [isHoveringCard, setIsHoveringCard] = useState(false);

  // Typewriter state
  const [roleIndex, setRoleIndex] = useState(0);
  const [typedText, setTypedText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = ROLES[roleIndex];
    let timeout: ReturnType<typeof setTimeout>;

    if (!isDeleting && typedText === currentRole) {
      timeout = setTimeout(() => setIsDeleting(true), 2000);
    } else if (isDeleting && typedText === "") {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % ROLES.length);
    } else {
      timeout = setTimeout(
        () => {
          setTypedText((prev) =>
            isDeleting
              ? currentRole.slice(0, prev.length - 1)
              : currentRole.slice(0, prev.length + 1)
          );
        },
        isDeleting ? 35 : 70
      );
    }

    return () => clearTimeout(timeout);
  }, [typedText, isDeleting, roleIndex]);

  const handleCardMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    const rotateY = (x - 0.5) * 24;
    const rotateX = (0.5 - y) * 22;
    setTilt({
      rotateX,
      rotateY,
      rotateZ: 0,
      glareX: x * 100,
      glareY: y * 100,
    });
  };

  const handleCardMouseLeave = () => {
    setIsHoveringCard(false);
    setTilt({ rotateX: 8, rotateY: -12, rotateZ: 1.5, glareX: 30, glareY: 20 });
  };

  return (
    <section className="relative pt-32 pb-20 md:pt-44 md:pb-28 px-6 overflow-hidden perspective-1000">
      {/* Animated Background Aurora */}
      <div className="absolute top-0 left-1/2 w-[1050px] h-[620px] pointer-events-none animate-aurora">
        <div className="absolute inset-0 bg-gradient-radial from-[#5E6AD2]/45 via-purple-500/15 to-transparent blur-3xl" />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="flex flex-col md:flex-row items-center gap-14 md:gap-20">
          {/* Left Column: Text Content */}
          <div className="flex-1 max-w-2xl text-center md:text-left order-2 md:order-1">
            {/* Animated Conic Border Beam Pill */}
            <div
              className="relative inline-flex p-[1px] rounded-full overflow-hidden mb-6 animate-fade-in-up"
              style={{ animationDelay: "0ms" }}
            >
              <span
                className="absolute inset-[-150%] animate-spin-slow"
                style={{
                  background:
                    "conic-gradient(from 0deg, transparent 0deg, #5E6AD2 90deg, #a78bfa 140deg, transparent 210deg)",
                }}
              />
              <div className="relative inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-background/95 backdrop-blur-md text-xs font-medium text-primary">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                </span>
                Available for hire
              </div>
            </div>

            <h1
              className="text-4xl md:text-6xl font-bold tracking-tight text-text-main mb-4 leading-[1.12] animate-fade-in-up"
              style={{ animationDelay: "100ms" }}
            >
              Crafting minimal, <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-[#8B95F6] to-purple-300 animate-text-gradient">
                high-performance
              </span>{" "}
              <br />
              web interfaces.
            </h1>

            {/* Dynamic Typewriter Role Line */}
            <div
              className="flex items-center justify-center md:justify-start gap-2 text-base md:text-lg font-mono text-primary/95 mb-6 min-h-[28px] animate-fade-in-up"
              style={{ animationDelay: "160ms" }}
            >
              <span className="text-text-muted/70">&gt;</span>
              <span>{typedText}</span>
              <span className="inline-block w-[2px] h-5 bg-primary animate-cursor" />
            </div>

            <p
              className="text-base md:text-lg text-text-muted leading-relaxed mb-8 max-w-lg mx-auto md:mx-0 animate-fade-in-up"
              style={{ animationDelay: "220ms" }}
            >
              I am Tegar Saputra, a Frontend Developer and Software Engineering graduate specializing in responsive, user-centric web and mobile applications using Vue.js, React, TypeScript, Tailwind CSS, Flutter, and AI-powered feature
              integrations.
            </p>

            <div
              className="flex flex-wrap gap-4 justify-center md:justify-start animate-fade-in-up"
              style={{ animationDelay: "320ms" }}
            >
              <MagneticButton
                onClick={() => document.getElementById("work")?.scrollIntoView({ behavior: "smooth" })}
                className="btn-shimmer group px-7 py-2.5 bg-text-main text-background font-medium rounded-full hover:bg-white transition-all duration-300 shadow-[0_0_25px_rgba(94,106,210,0.35)] hover:shadow-[0_0_35px_rgba(94,106,210,0.6)]"
              >
                View Work
              </MagneticButton>
              <MagneticButton
                onClick={() => document.getElementById("footer")?.scrollIntoView({ behavior: "smooth" })}
                className="px-7 py-2.5 bg-white/[0.03] text-text-main border border-white/15 font-medium rounded-full hover:bg-white/10 hover:border-primary/50 transition-all duration-300"
              >
                Contact Me
              </MagneticButton>
            </div>
          </div>

          {/* Right Column: Interactive 3D Tilted Image + Floating Tech Badges */}
          <div
            className="flex-1 w-full max-w-md relative order-1 md:order-2 flex justify-center md:justify-end animate-fade-in-up"
            style={{ animationDelay: "220ms" }}
          >
            {/* Glow/Blur effect behind the image */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[140%] h-[140%] bg-gradient-to-tr from-primary/30 via-purple-500/20 to-transparent blur-[65px] rounded-full pointer-events-none opacity-85 animate-pulse"></div>

            {/* Floating wrapper */}
            <div className="relative animate-float-slow w-full max-w-sm">
              {/* Floating Orbiting Tech Badges */}
              <div
                className="hidden sm:flex items-center gap-2 absolute -left-8 top-12 z-30 px-3 py-1.5 rounded-full glass-panel shadow-lg shadow-black/40 border border-primary/30 text-xs font-medium text-text-main animate-float-badge"
                style={{ animationDelay: "0s" }}
              >
                <span className="h-2 w-2 rounded-full bg-cyan-400 shadow-[0_0_8px_#22d3ee]" />
                React &amp; Vue 3
              </div>

              <div
                className="hidden sm:flex items-center gap-2 absolute -right-6 top-1/3 z-30 px-3 py-1.5 rounded-full glass-panel shadow-lg shadow-black/40 border border-purple-400/30 text-xs font-medium text-text-main animate-float-badge"
                style={{ animationDelay: "1.4s" }}
              >
                <span className="h-2 w-2 rounded-full bg-purple-400 shadow-[0_0_8px_#c084fc]" />
                Gemini AI
              </div>

              <div
                className="hidden sm:flex items-center gap-2 absolute -left-4 bottom-10 z-30 px-3 py-1.5 rounded-full glass-panel shadow-lg shadow-black/40 border border-emerald-400/30 text-xs font-medium text-text-main animate-float-badge"
                style={{ animationDelay: "2.4s" }}
              >
                <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
                Flutter Mobile
              </div>

              {/* Interactive 3D Container */}
              <div
                onMouseEnter={() => setIsHoveringCard(true)}
                onMouseMove={handleCardMouseMove}
                onMouseLeave={handleCardMouseLeave}
                className="relative cursor-pointer"
                style={{
                  transform: `perspective(1200px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg) rotateZ(${tilt.rotateZ}deg) scale(${isHoveringCard ? 1.04 : 1})`,
                  transformStyle: "preserve-3d",
                  transition: isHoveringCard
                    ? "transform 0.1s ease-out"
                    : "transform 0.75s cubic-bezier(0.22, 1, 0.36, 1)",
                }}
              >
                {/* Animated Conic Border Wrapper around Profile Card */}
                <div className="relative p-[1.5px] rounded-xl overflow-hidden shadow-[0_25px_70px_-15px_rgba(94,106,210,0.45)]">
                  <span
                    className="absolute inset-[-120%] animate-spin-slow opacity-70"
                    style={{
                      background:
                        "conic-gradient(from 0deg, transparent 0deg, rgba(94,106,210,0.85) 60deg, rgba(167,139,250,0.6) 110deg, transparent 180deg)",
                    }}
                  />

                  {/* App Window Frame */}
                  <div className="relative rounded-[11px] overflow-hidden bg-surface/90 backdrop-blur-md">
                    {/* Window Header / Traffic Lights */}
                    <div className="h-8 bg-white/5 border-b border-white/10 flex items-center justify-between px-4">
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-[#FF5F57] shadow-inner opacity-85"></div>
                        <div className="w-3 h-3 rounded-full bg-[#FEBC2E] shadow-inner opacity-85"></div>
                        <div className="w-3 h-3 rounded-full bg-[#28C840] shadow-inner opacity-85"></div>
                      </div>
                      <span className="text-[10px] font-mono text-text-muted/70">tegars.dev</span>
                    </div>

                    {/* Image Container */}
                    <div className="relative group">
                      <div className="absolute inset-0 bg-gradient-to-tr from-primary/15 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10 pointer-events-none"></div>

                      {/* Dynamic Mouse-Tracking Glass Sheen Reflection */}
                      <div
                        className="absolute inset-0 pointer-events-none z-20 transition-opacity duration-300"
                        style={{
                          background: `radial-gradient(circle at ${tilt.glareX}% ${tilt.glareY}%, rgba(255,255,255,0.28), transparent 58%)`,
                          opacity: isHoveringCard ? 0.95 : 0.35,
                        }}
                      ></div>

                      {/* Profile Image */}
                      <img
                        src="/myfoto.png"
                        onError={(e) => {
                          console.error("Image failed to load");
                          e.currentTarget.src = "https://placehold.co/600x800/1A1C20/666?text=Profile";
                        }}
                        alt="Profile"
                        className="w-full h-auto object-cover aspect-[4/5] grayscale-[8%] group-hover:grayscale-0 transition-all duration-700"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Animated Scroll Down Indicator */}
        <div
          className="mt-16 md:mt-20 flex justify-center animate-fade-in-up"
          style={{ animationDelay: "500ms" }}
        >
          <button
            onClick={() => document.getElementById("work")?.scrollIntoView({ behavior: "smooth" })}
            aria-label="Scroll to Selected Work"
            className="group flex flex-col items-center gap-2 text-text-muted/60 hover:text-primary transition-colors"
          >
            <span className="text-[11px] font-mono tracking-widest uppercase">Scroll</span>
            <div className="w-5 h-8 rounded-full border border-white/15 group-hover:border-primary/50 flex justify-center pt-1.5 transition-colors">
              <span className="w-1 h-2 rounded-full bg-primary animate-scroll-bounce" />
            </div>
          </button>
        </div>
      </div>

      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808014_1px,transparent_1px),linear-gradient(to_bottom,#80808014_1px,transparent_1px)] bg-[size:28px_28px] pointer-events-none mask-gradient-to-b from-transparent via-background to-transparent z-0 opacity-25"></div>
    </section>
  );
};
