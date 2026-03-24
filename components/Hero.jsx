"use client";

import { motion } from "framer-motion";
import { MapPin } from "lucide-react";

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  return (
    <section id="hero" className="min-h-screen flex flex-col justify-center items-start px-6 pt-20 relative overflow-hidden">
      <div className="container mx-auto">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-4xl"
        >
          <motion.div variants={itemVariants} className="flex items-center gap-2 mb-6 text-foreground/60 font-medium">
            <MapPin size={18} />
            <span>Chennai, India</span>
          </motion.div>

          <motion.h2 variants={itemVariants} className="text-xl md:text-2xl font-medium mb-4 text-foreground/80 tracking-tight">
            Software Developer
          </motion.h2>

          <motion.h1 
            variants={itemVariants} 
            className="text-6xl md:text-8xl lg:text-9xl font-black tracking-tighter mb-8 leading-[0.9] text-accent"
          >
            GOWSALYA D.
          </motion.h1>

          <motion.p 
            variants={itemVariants} 
            className="text-2xl md:text-3xl text-foreground/60 max-w-2xl leading-relaxed tracking-tight"
          >
            Building scalable web & mobile applications with modern technologies.
          </motion.p>

          <motion.div variants={itemVariants} className="mt-12 flex gap-6">
            <a 
              href="#projects" 
              className="px-8 py-4 bg-accent text-background rounded-full font-bold text-lg hover:scale-105 transition-transform"
            >
              View Projects
            </a>
            <a 
              href="#contact" 
              className="px-8 py-4 border border-white/20 rounded-full font-bold text-lg hover:bg-white/5 transition-colors"
            >
              Let&apos;s Talk
            </a>
          </motion.div>
        </motion.div>
      </div>

      {/* Subtle background parallax element (placeholder representation) */}
      <div className="absolute -bottom-20 -right-20 w-96 h-96 bg-accent/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-40 -left-20 w-72 h-72 bg-accent/5 rounded-full blur-[100px] pointer-events-none" />
    </section>
  );
}
