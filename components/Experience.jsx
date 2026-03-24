"use client";

import { motion } from "framer-motion";

const experiences = [
  {
    company: "Quantzi InfoTech Pvt Ltd",
    role: "Software Developer",
    period: "Nov 2023 – Present",
    location: "Chennai, India",
    achievements: [
      "Built scalable web & mobile applications from scratch using React and React Native.",
      "Developed robust admin dashboards with complex data management features.",
      "Implemented highly reusable component libraries to improve project efficiency.",
      "Successfully integrated REST APIs and maintained Google Sheets backends for logistics automation.",
    ],
  },
  // Add more historical experience if available, otherwise focus on current
];

export default function Experience() {
  return (
    <section id="experience" className="py-32 px-6">
      <div className="container mx-auto">
        <motion.div
           initial={{ opacity: 0, y: 40 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
           className="mb-24"
        >
          <h3 className="text-sm font-bold uppercase tracking-[0.2em] mb-4 text-foreground/40">Background</h3>
          <h2 className="text-5xl md:text-7xl font-black tracking-tighter">EXPERIENCE</h2>
        </motion.div>

        <div className="max-w-4xl">
          {experiences.map((exp, idx) => (
            <motion.div
              key={exp.company}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="relative pl-8 md:pl-12 border-l border-white/10 pb-16 last:pb-0"
            >
              {/* Timeline Marker */}
              <div className="absolute left-[-5px] top-0 w-[10px] h-[10px] rounded-full bg-accent shadow-[0_0_15px_rgba(255,255,255,0.5)]" />
              
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
                <div>
                  <h4 className="text-2xl font-bold text-accent">{exp.role}</h4>
                  <p className="text-lg text-foreground/60">{exp.company}</p>
                </div>
                <div className="text-right md:text-right">
                  <p className="text-sm font-bold uppercase tracking-widest text-foreground/40">{exp.period}</p>
                  <p className="text-xs text-foreground/30">{exp.location}</p>
                </div>
              </div>

              <ul className="space-y-4">
                {exp.achievements.map((ach, aIdx) => (
                  <motion.li 
                    key={aIdx} 
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: (idx * 0.2) + (aIdx * 0.1), duration: 0.5 }}
                    className="flex items-start gap-4 text-foreground/60 leading-relaxed"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-accent/30 mt-2.5 shrink-0" />
                    {ach}
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
