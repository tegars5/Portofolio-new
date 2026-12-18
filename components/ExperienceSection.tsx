import React from "react";
import { Experience } from "../types";
import { IconBriefcase } from "./Icons";
import { Reveal, SpotlightCard } from "./MotionPrimitives";

const EXPERIENCES: Experience[] = [
  {
    id: "1",
    role: "Frontend / Full-Stack Developer Intern",
    company: "PT Fujiyama Technology Solutions",
    period: "April 2025 — November 2025",
    category: "Work Experience",
    description:
      "Developed responsive and dynamic user interfaces for internal systems and operational web workflows using Laravel Blade, Livewire, and Tailwind CSS. Built cross-platform Android mobile UIs with Flutter integrated with RESTful backend APIs, and collaborated on deployment, UI debugging, and production monitoring.",
    technologies: ["Laravel Blade", "Livewire", "Tailwind CSS", "Flutter", "RESTful API"],
  },
  {
    id: "2",
    role: "Head of Ministry of Foreign Affairs",
    company: "Student Executive Board (BEM)",
    period: "July 2024 — July 2025",
    category: "Organizational Experience",
    description:
      "Led and coordinated the Ministry of Foreign Affairs in establishing external partnerships and inter-institutional relations. Represented the organization in strategic collaborations and multi-stakeholder meetings while executing collaborative programs and institutional visits.",
    technologies: ["Leadership", "Communication", "Partnership Strategy", "Event Coordination"],
  },
];

export const ExperienceSection: React.FC = () => {
  return (
    <section id="experience" className="py-24 relative border-t border-border/50 bg-gradient-to-b from-background to-surface/30">
      <div className="max-w-5xl mx-auto px-6">
        <Reveal>
          <div className="flex items-center gap-3 mb-12">
            <div className="p-2 bg-primary/10 rounded-lg text-primary">
              <IconBriefcase />
            </div>
            <h2 className="text-2xl font-semibold text-text-main">Experience</h2>
          </div>
        </Reveal>

        <div className="relative space-y-5 md:pl-6 before:hidden md:before:block before:absolute before:left-[7px] before:top-4 before:bottom-4 before:w-px before:bg-gradient-to-b before:from-primary/60 before:via-border before:to-transparent">
          {EXPERIENCES.map((exp, index) => (
            <Reveal key={exp.id} delay={index * 120}>
              <div className="relative">
                <span className="hidden md:block absolute -left-[22px] top-7 h-3 w-3 rounded-full bg-background border-2 border-primary shadow-[0_0_12px_rgba(94,106,210,0.8)]" />
                <SpotlightCard className="group p-6 rounded-xl border border-border/40 bg-surface/10 hover:border-primary/40 hover:bg-surface/60 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_10px_30px_-15px_rgba(94,106,210,0.3)]">
                  <div className="relative z-10">
                    <div className="flex flex-col md:flex-row md:items-baseline md:justify-between mb-2">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <h3 className="text-lg font-medium text-text-main group-hover:text-primary transition-colors">{exp.role}</h3>
                        {exp.category && (
                          <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-white/5 border border-white/10 text-text-muted">
                            {exp.category}
                          </span>
                        )}
                      </div>
                      <span className="text-sm font-mono text-text-muted mt-1 md:mt-0">{exp.period}</span>
                    </div>

                    <div className="text-base text-text-main/80 mb-4 font-medium">{exp.company}</div>

                    <p className="text-sm text-text-muted leading-relaxed max-w-2xl mb-4">{exp.description}</p>

                    {exp.technologies && (
                      <div className="flex flex-wrap gap-2">
                        {exp.technologies.map((tech) => (
                          <span key={tech} className="text-xs text-text-muted/80 font-mono px-2 py-0.5 bg-white/5 border border-white/5 rounded group-hover:border-primary/20 transition-colors">
                            {tech}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </SpotlightCard>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
