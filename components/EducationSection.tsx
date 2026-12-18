import React from "react";
import { Education, Certification } from "../types";
import { IconEducation } from "./Icons";
import { Reveal, SpotlightCard } from "./MotionPrimitives";

const EDUCATION_DATA: Education[] = [
  {
    id: "1",
    degree: "Bachelor's Degree in Software Engineering (Graduated)",
    institution: "Global Institute Technology and Business",
    period: "2022 – 2026",
    gpa: "GPA: 3.76 / 4.00",
    description:
      "Graduated with a strong focus on modern software engineering, frontend web development (Vue.js, React, TypeScript), and cross-platform mobile application development (Flutter). Completed undergraduate thesis building a real-time ordering and delivery tracking mobile application.",
  },
];

const CERTIFICATIONS: Certification[] = [
  {
    id: "cert-1",
    title: "Full-Stack Laravel 11, React, TypeScript: Website Rent",
    issuer: "BuildWithAngga",
    date: "Nov 2025",
  },
  {
    id: "cert-2",
    title: "Full-Stack Flutter Developer: Build Hotels App",
    issuer: "BuildWithAngga",
    date: "Nov 2025",
  },
  {
    id: "cert-3",
    title: "Dart & Flutter Development Bootcamp: Find House App",
    issuer: "BuildWithAngga",
    date: "Oct 2024",
  },
  {
    id: "cert-4",
    title: "Learn JavaScript for Beginners",
    issuer: "Udemy YouAccel Training",
    date: "Aug 2023",
  },
];

export const EducationSection: React.FC = () => {
  return (
    <section id="education" className="py-24 relative border-t border-border/50 bg-gradient-to-b from-surface/10 to-background">
      <div className="max-w-5xl mx-auto px-6">
        <Reveal>
          <div className="flex items-center gap-3 mb-12">
            <div className="p-2 bg-primary/10 rounded-lg text-primary">
              <IconEducation />
            </div>
            <h2 className="text-2xl font-semibold text-text-main">Education & Certifications</h2>
          </div>
        </Reveal>

        <div className="space-y-4">
          {EDUCATION_DATA.map((edu) => (
            <Reveal key={edu.id} delay={80}>
              <SpotlightCard className="group p-6 rounded-xl border border-border/40 bg-surface/5 hover:border-primary/40 hover:bg-surface/35 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_10px_30px_-15px_rgba(94,106,210,0.3)]">
                <div className="relative z-10">
                  <div className="flex flex-col md:flex-row md:items-baseline md:justify-between mb-2">
                    <h3 className="text-lg font-medium text-text-main group-hover:text-white transition-colors">{edu.degree}</h3>
                    <span className="text-sm font-mono text-text-muted mt-1 md:mt-0">{edu.period}</span>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 mb-3">
                    <span className="text-base text-primary/90 font-medium">{edu.institution}</span>
                    {edu.gpa && (
                      <span className="px-2 py-0.5 text-xs font-mono text-text-main bg-primary/10 border border-primary/20 rounded">
                        {edu.gpa}
                      </span>
                    )}
                  </div>

                  {edu.description && <p className="text-sm text-text-muted leading-relaxed max-w-2xl">{edu.description}</p>}
                </div>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>

        <div className="mt-10">
          <Reveal delay={120}>
            <h3 className="text-sm font-medium uppercase tracking-wider text-text-muted mb-4">Certifications & Bootcamps</h3>
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {CERTIFICATIONS.map((cert, index) => (
              <Reveal key={cert.id} delay={150 + index * 70} className="h-full">
                <SpotlightCard className="group h-full p-4 rounded-xl border border-border/40 bg-surface/10 hover:border-primary/35 hover:bg-surface/40 transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between gap-2">
                  <div className="relative z-10 text-sm font-medium text-text-main group-hover:text-white transition-colors">{cert.title}</div>
                  <div className="relative z-10 flex items-center justify-between text-xs text-text-muted">
                    <span>{cert.issuer}</span>
                    <span className="font-mono">{cert.date}</span>
                  </div>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
