// FILE: components/ToolsSection.tsx

import React from "react";
// Import IconCode dan IconBriefcase yang baru digunakan
import { IconVSCode, IconFigma, IconGit, IconTerminal, IconChrome, IconDatabase, IconCode, IconBriefcase } from "./Icons";
import { Tool } from "../types";
import { Reveal, SpotlightCard } from "./MotionPrimitives";

const TOOLS: Tool[] = [
  {
    name: "Vue.js, React & TypeScript",
    description: "Modern Frontend Web Development (JS, HTML5, CSS3)",
    icon: IconCode,
  },
  {
    name: "Tailwind CSS & Bootstrap",
    description: "Responsive UI & Component Styling Frameworks",
    icon: IconFigma,
  },
  {
    name: "Flutter, Dart & Figma",
    description: "Cross-Platform Mobile UI Implementation",
    icon: IconChrome,
  },
  {
    name: "RESTful & AI APIs (Gemini / OpenAI)",
    description: "API Integration & State Management (Pinia)",
    icon: IconTerminal,
  },
  {
    name: "Laravel, MySQL, PostgreSQL & Supabase",
    description: "Backend Basics & Database (CodeIgniter, Firebase)",
    icon: IconDatabase,
  },
  {
    name: "Git, GitHub & Deployment",
    description: "Version Control, Server Deployment & Monitoring",
    icon: IconGit,
  },
];

const MARQUEE_SKILLS = [
  "Vue.js",
  "React",
  "TypeScript",
  "JavaScript",
  "Tailwind CSS",
  "Flutter",
  "Dart",
  "Gemini API",
  "OpenAI API",
  "Pinia",
  "Laravel",
  "RESTful APIs",
  "PostgreSQL",
  "MySQL",
  "Supabase",
  "Firebase",
  "Figma",
  "Git & GitHub",
];

export const ToolsSection: React.FC = () => {
  return (
    <section id="tools" className="py-24 relative border-t border-border/50 overflow-hidden">
      <div className="max-w-5xl mx-auto px-6">
        <Reveal>
          <div className="flex items-center gap-3 mb-10">
            <div className="p-2 bg-primary/10 rounded-lg text-primary">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
                <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"></path>
              </svg>
            </div>
            <h2 className="text-2xl font-semibold text-text-main">Core Technology Stack</h2>
          </div>
        </Reveal>

        {/* Infinite Auto-Scrolling Tech Marquee */}
        <Reveal delay={80}>
          <div className="marquee-mask overflow-hidden mb-10 py-2">
            <div className="animate-marquee gap-3">
              {[...MARQUEE_SKILLS, ...MARQUEE_SKILLS].map((skill, idx) => (
                <span
                  key={`${skill}-${idx}`}
                  className="mx-1.5 inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-mono text-text-muted bg-surface/70 border border-border/70 hover:border-primary/50 hover:text-text-main hover:bg-primary/10 transition-colors cursor-default whitespace-nowrap"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-primary/80" />
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {TOOLS.map((tool, index) => (
            <Reveal key={tool.name} delay={index * 75} className="h-full">
              <SpotlightCard className="group h-full flex items-center gap-4 p-4 rounded-xl border border-border/40 bg-surface/20 hover:bg-surface hover:border-primary/45 transition-all duration-300 hover:shadow-[0_12px_35px_-15px_rgba(94,106,210,0.45)] hover:-translate-y-1.5">
                <div className="relative z-10 p-2.5 rounded-lg bg-background border border-border/50 text-text-muted group-hover:text-primary group-hover:border-primary/40 group-hover:scale-110 group-hover:-rotate-6 transition-all duration-300">
                  <tool.icon className="w-5 h-5" />
                </div>
                <div className="relative z-10">
                  <div className="text-sm font-medium text-text-main group-hover:text-white transition-colors">{tool.name}</div>
                  <div className="text-xs text-text-muted font-normal mt-0.5">{tool.description}</div>
                </div>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
