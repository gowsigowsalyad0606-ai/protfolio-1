"use client";

import { motion } from "framer-motion";

const skillCategories = [
  {
    title: "Frontend",
    skills: ["React.js", "Angular", "React Native", "Next.js", "HTML", "CSS", "JavaScript", "Tailwind CSS"],
  },
  {
    title: "Backend",
    skills: ["Node.js", "Golang", "REST APIs", "Express.js", "SQL", "NoSQL"],
  },
  {
    title: "Tools & Others",
    skills: ["Git", "Postman", "Redux Toolkit", "Figma", "Firebase", "Vercel"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="py-32 px-6 bg-secondary/20">
      <div className="container mx-auto">
        <motion.div
           initial={{ opacity: 0, y: 40 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
           className="mb-24"
        >
          <h3 className="text-sm font-bold uppercase tracking-[0.2em] mb-4 text-foreground/40">Expertise</h3>
          <h2 className="text-5xl md:text-7xl font-black tracking-tighter">SKILLS</h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-16">
          {skillCategories.map((category, idx) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.6 }}
              className="flex flex-col gap-8"
            >
              <h4 className="text-xl font-bold border-b border-white/10 pb-4 text-accent">{category.title}</h4>
              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill, sIdx) => (
                  <motion.span
                    key={skill}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: (idx * 0.1) + (sIdx * 0.05), duration: 0.4 }}
                    className="px-4 py-2 bg-secondary rounded-lg text-sm font-medium hover:bg-accent hover:text-background transition-colors cursor-default"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Word-by-word staggered text section */}
        <div className="mt-32 max-w-4xl">
           <p className="text-3xl md:text-5xl font-medium leading-tight text-foreground/80">
            {"Continuously learning and adapting to the latest industry standards to build the future of the web.".split(" ").map((word, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.3 }}
                className="inline-block mr-[0.5rem]"
              >
                {word}
              </motion.span>
            ))}
           </p>
        </div>
      </div>
    </section>
  );
}
