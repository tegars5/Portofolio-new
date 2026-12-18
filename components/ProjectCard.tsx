import React, { useRef, useState } from 'react';
import { Project } from '../types';
import { IconArrowUpRight } from './Icons';

interface ProjectCardProps {
  project: Project;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  const isExternal = project.link?.startsWith('http');
  const cardRef = useRef<HTMLAnchorElement>(null);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0, active: false });

  const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect || !cardRef.current) return;
    const relX = e.clientX - rect.left;
    const relY = e.clientY - rect.top;
    cardRef.current.style.setProperty('--mouse-x', `${relX}px`);
    cardRef.current.style.setProperty('--mouse-y', `${relY}px`);

    const x = relX / rect.width - 0.5;
    const y = relY / rect.height - 0.5;
    setTilt({
      rotateX: -y * 7,
      rotateY: x * 7,
      active: true,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0, active: false });
  };

  return (
    <a 
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      href={project.link || '#'}
      target={isExternal ? '_blank' : undefined}
      rel={isExternal ? 'noopener noreferrer' : undefined}
      style={{
        transform: `perspective(1000px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg) translateY(${tilt.active ? -6 : 0}px)`,
        transition: tilt.active
          ? 'transform 0.12s ease-out, border-color 0.3s ease, box-shadow 0.3s ease'
          : 'transform 0.6s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.3s ease, box-shadow 0.3s ease',
      }}
      className="spotlight-card group relative flex flex-col h-full bg-surface border border-border rounded-xl overflow-hidden hover:border-primary/50 hover:shadow-[0_18px_45px_-12px_rgba(94,106,210,0.35)] will-change-transform"
    >
      {/* Image Container with Overlay & Shine Sweep */}
      <div className="card-shine relative aspect-video overflow-hidden bg-[#1A1C20]">
        <img 
          src={project.imageUrl} 
          alt={project.title} 
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110 opacity-85 group-hover:opacity-100"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/85 via-background/15 to-transparent opacity-70 group-hover:opacity-35 transition-opacity duration-500"></div>
        {project.status && (
          <div className="absolute top-3 left-3 z-10 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium bg-background/80 backdrop-blur-md border border-white/15 text-text-main shadow-sm transition-transform duration-300 group-hover:scale-105">
            {project.status}
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col flex-grow relative z-10">
        <div className="flex justify-between items-start gap-2 mb-2">
          <h3 className="text-lg font-medium text-text-main group-hover:text-white transition-colors">
            {project.title}
          </h3>
          <div className="text-text-muted group-hover:text-primary transition-all opacity-0 -translate-x-2 translate-y-1 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0 duration-300 shrink-0">
            <IconArrowUpRight />
          </div>
        </div>
        
        <p className="text-sm text-text-muted leading-relaxed mb-4 flex-grow">
          {project.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mt-auto">
          {project.tags.map(tag => (
            <span 
              key={tag} 
              className="px-2 py-0.5 text-xs font-medium text-text-muted bg-white/5 border border-white/5 rounded-md group-hover:border-primary/30 group-hover:bg-primary/10 group-hover:text-text-main transition-all duration-300"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </a>
  );
};
