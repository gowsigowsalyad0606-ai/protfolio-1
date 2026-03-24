"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ExternalLink, Github } from "lucide-react";

const projects = [
  {
    title: "Buy My Plot",
    description: "A comprehensive full-stack property listing platform featuring distinct modules for buyers, sellers, and administrators. Includes authentication, listing management, and streamlined admin workflows.",
    image: "/projects/buymyplot.png",
    tags: ["React", "Node.js", "MongoDB", "Tailwind"],
    link: "#",
  },
  {
    title: "Integrata (CRM)",
    description: "A sophisticated CRM platform designed for dynamic form creation and complex workflow management. Features configurable backend APIs to handle diverse business logic requirements.",
    image: "/projects/integrata.png",
    tags: ["Next.js", "Golang", "PostgreSQL", "Framer Motion"],
    link: "#",
  },
  {
    title: "Avita",
    description: "An efficient PG management system consisting of a powerful admin dashboard and a user-friendly mobile application for seamless residential management.",
    image: "/projects/avita.png",
    tags: ["Angular", "React Native", "Firebase"],
    link: "#",
  },
  {
    title: "NorthWood Shipping",
    description: "A highly responsive logistics website integrated with a Google Sheets backend for real-time tracking and automated data management.",
    image: "/projects/northwood.png",
    tags: ["Next.js", "Google Sheets API", "Tailwind"],
    link: "#",
  },
];

const otherProjects = [
  "SMSZOOZOO", "TNDS", "ECO Edit", "Cr8tive"
];

export default function Projects() {
  return (
    <section id="projects" className="py-32 px-6">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mb-24"
        >
          <h3 className="text-sm font-bold uppercase tracking-[0.2em] mb-4 text-foreground/40 text-center">Featured Work</h3>
          <h2 className="text-5xl md:text-7xl font-black text-center tracking-tighter">PROJECTS</h2>
        </motion.div>

        <div className="flex flex-col gap-32 md:gap-48">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
              className={`flex flex-col ${index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"} gap-12 items-center`}
            >
              {/* Image Container */}
              <div className="w-full md:w-3/5 group relative overflow-hidden rounded-2xl bg-secondary aspect-video">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center gap-4">
                  <div className="p-3 bg-accent text-background rounded-full hover:scale-110 transition-transform">
                    <ExternalLink size={24} />
                  </div>
                </div>
              </div>

              {/* Content Container */}
              <div className="w-full md:w-2/5 flex flex-col gap-6">
                <div className="flex flex-wrap gap-2">
                  {project.tags.map(tag => (
                    <span key={tag} className="text-[10px] font-bold uppercase tracking-widest px-3 py-1 border border-white/10 rounded-full text-foreground/40">
                      {tag}
                    </span>
                  ))}
                </div>
                <h3 className="text-4xl font-bold tracking-tight text-accent group-hover:-translate-y-2 transition-transform duration-500">
                  {project.title}
                </h3>
                <p className="text-lg text-foreground/60 leading-relaxed">
                  {project.description}
                </p>
                <div className="flex gap-4 mt-4">
                  <button className="text-sm font-bold uppercase tracking-[0.2em] border-b border-white/20 pb-1 hover:border-accent transition-colors">
                    View Case Study
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Other Projects Section */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-48 pt-24 border-t border-white/5"
        >
          <h4 className="text-xl font-bold mb-8 text-foreground/60 uppercase tracking-widest text-center">Other Noteworthy Builds</h4>
          <div className="flex flex-wrap justify-center gap-4">
            {otherProjects.map(proj => (
              <span key={proj} className="px-8 py-4 bg-secondary/50 rounded-xl text-lg font-medium hover:bg-white/5 transition-colors cursor-default">
                {proj}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
