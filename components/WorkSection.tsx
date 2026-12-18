import React from "react";
import { Project } from "../types";
import { ProjectCard } from "./ProjectCard";
import { IconCode } from "./Icons";

const PROJECTS: Project[] = [
  {
    id: "ai-chatbot",
    title: "AI Chatbot Web Application",
    status: "In Progress",
    description:
      "A responsive conversational AI web interface featuring real-time streaming responses, typing indicators, conversation history management, markdown/code syntax rendering, and one-click copy functionality.",
    tags: ["React", "TypeScript", "Tailwind CSS", "Gemini API"],
    imageUrl: "/images/projects/ai-chatbot.jpg",
    link: "https://github.com/tegars5",
  },
  {
    id: "ai-expense-tracker",
    title: "AI Expense Tracker (Smart Budget Input)",
    status: "In Progress",
    description:
      "A smart personal finance tracker that parses natural language expense notes into structured categories, amounts, and dates using AI API integration, complete with interactive charts, category filters, and summary cards.",
    tags: ["React", "Vue 3", "TypeScript", "Tailwind CSS", "Gemini API"],
    imageUrl: "/images/projects/ai-expense-tracker.jpg",
    link: "https://github.com/tegars5",
  },
  {
    id: "ai-caption-generator",
    title: "AI Caption & Content Generator for SMEs & Creators",
    status: "In Progress",
    description:
      "A web-based marketing assistant tailored for small businesses (UMKM) and content creators to generate platform-specific hooks, captions, and hashtags for TikTok, Instagram, and Shopee with customizable tones and saved drafts.",
    tags: ["React", "TypeScript", "Tailwind CSS", "Gemini API"],
    imageUrl: "/images/projects/ai-caption-generator.jpg",
    link: "https://github.com/tegars5",
  },
  {
    id: "go-core-erp",
    title: "Go-CoreERP Frontend Dashboard",
    description:
      "Modular ERP frontend views covering Master Data, Inventory, Sales, and Financial Reports integrated with a Go RESTful backend, featuring Pinia state management, dynamic data tables, form validation, and role-based navigation.",
    tags: ["Vue 3", "TypeScript", "Pinia", "Tailwind CSS"],
    imageUrl: "/images/projects/go-core-erp.jpg",
    link: "https://github.com/tegars5",
  },
  {
    id: "palm-kernel-app",
    title: "Palm Kernel Shell Ordering & Tracking Mobile App",
    status: "Undergraduate Thesis",
    description:
      "A client-side mobile application enabling customers to place orders, process payments via Tripay, and track deliveries in real time, built with responsive Flutter widgets and structured RESTful API integration.",
    tags: ["Flutter", "Dart", "Google Maps API", "RESTful API"],
    imageUrl: "/images/projects/palm-kernel-app.jpg",
    link: "https://github.com/tegars5",
  },
  {
    id: "1",
    title: "Hotel Booking App",
    description: "A cross-platform mobile application for hotel reservations, built using Flutter and Firebase, featuring state management powered by GetX for reactive performance.",
    tags: ["Flutter", "Firebase", "GetX"],
    imageUrl: "/images/projects/project1.png",
    link: "#",
  },
  {
    id: "2",
    title: "Enterprise Management System (Full-Stack)",
    description: "Developed a robust internal management system with a decoupled architecture. Frontend built with React/TypeScript, backend powered by Laravel 11 API.",
    tags: ["Laravel 11", "React", "TypeScript", "API", "MySQL"],
    imageUrl: "/images/projects/project2.jpg",
    link: "#",
  },
  {
    id: "3",
    title: "Find House App",
    description: "A mobile application to search and book properties, focusing on high-quality UI/UX and smooth performance across iOS and Android.",
    tags: ["Flutter", "Dart"],
    imageUrl: "/images/projects/project3.png",
    link: "#",
  },
  {
    id: "4",
    title: "GO-BOOK App",
    description: "A Flutter-based mobile application for reading and managing e-books, successfully launched and available on the Google Play Store.",
    tags: ["Flutter", "Mobile", "Dart"],
    imageUrl: "/images/projects/project4.jpeg",
    link: "#",
  },
];

export const WorkSection: React.FC = () => {
  return (
    <section id="work" className="py-24 relative border-t border-border/50">
      <div className="max-w-5xl mx-auto px-6">
        <div className="flex items-center gap-3 mb-12">
          <div className="p-2 bg-primary/10 rounded-lg text-primary">
            <IconCode />
          </div>
          <h2 className="text-2xl font-semibold text-text-main">Selected Work</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {PROJECTS.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
};
