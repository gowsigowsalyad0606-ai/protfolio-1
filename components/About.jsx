"use client";

import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="about" className="py-32 px-6 bg-secondary/30 relative">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-4xl"
        >
          <h3 className="text-sm font-bold uppercase tracking-[0.2em] mb-12 text-foreground/40">About Me</h3>
          
          <h2 className="text-4xl md:text-6xl font-bold mb-12 leading-tight tracking-tight">
            I craft digital experiences that balance <span className="text-accent">performance, scalability</span>, and user interface.
          </h2>

          <div className="grid md:grid-cols-2 gap-12 text-lg text-foreground/60 leading-relaxed">
            <p>
              Currently working as a <span className="text-foreground">Software Developer at Quantzi InfoTech Pvt Ltd</span> (since Nov 2023), 
              I specialize in building robust applications using React, Next.js, and React Native.
            </p>
            <p>
              My focus is always on writing clean, maintainable code and delivering products that provide 
              exceptional user experiences while staying technically sound and scalable.
            </p>
          </div>

          <div className="mt-16 pt-16 border-t border-white/5 grid grid-cols-2 md:grid-cols-4 gap-8">
            <div>
              <p className="text-3xl font-bold text-accent">1+</p>
              <p className="text-sm text-foreground/40 uppercase tracking-widest mt-1">Years Experience</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-accent">10+</p>
              <p className="text-sm text-foreground/40 uppercase tracking-widest mt-1">Projects Done</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
