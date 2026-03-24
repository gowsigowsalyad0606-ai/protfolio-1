"use client";

import { motion } from "framer-motion";
import { Mail, Phone, ArrowRight } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="py-32 px-6 bg-secondary/50 relative overflow-hidden">
      <div className="container mx-auto relative z-10">
        <motion.div
           initial={{ opacity: 0, y: 40 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
           className="mb-24"
        >
          <h3 className="text-sm font-bold uppercase tracking-[0.2em] mb-4 text-foreground/40 text-center md:text-left">Get In Touch</h3>
          <h2 className="text-5xl md:text-8xl font-black tracking-tighter leading-none mb-4 text-center md:text-left">LET&apos;S WORK<br />TOGETHER</h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-24 items-start">
          {/* Contact Links */}
          <div className="flex flex-col gap-12">
            <p className="text-2xl text-foreground/60 max-w-md leading-relaxed text-center md:text-left mx-auto md:mx-0">
              Have a project in mind? Reach out and let&apos;s build something extraordinary together.
            </p>
            
            <div className="flex flex-col gap-6">
              <a 
                href="mailto:gowsigowsalyad0606@gmail.com" 
                className="group flex items-center justify-between p-8 bg-secondary rounded-2xl hover:bg-accent transition-colors duration-500"
              >
                <div className="flex items-center gap-6">
                  <div className="p-4 bg-background rounded-full group-hover:bg-white/10 transition-colors">
                    <Mail size={24} className="group-hover:text-background" />
                  </div>
                  <div>
                    <p className="text-sm font-bold uppercase tracking-widest text-foreground/40 group-hover:text-background/60">Email Me</p>
                    <p className="text-xl font-bold group-hover:text-background">gowsigowsalyad0606@gmail.com</p>
                  </div>
                </div>
                <ArrowRight className="group-hover:text-background group-hover:translate-x-2 transition-all" />
              </a>

              <a 
                href="tel:8248765239" 
                className="group flex items-center justify-between p-8 bg-secondary rounded-2xl hover:bg-accent transition-colors duration-500"
              >
                <div className="flex items-center gap-6">
                  <div className="p-4 bg-background rounded-full group-hover:bg-white/10 transition-colors">
                    <Phone size={24} className="group-hover:text-background" />
                  </div>
                  <div>
                    <p className="text-sm font-bold uppercase tracking-widest text-foreground/40 group-hover:text-background/60">Call Me</p>
                    <p className="text-xl font-bold group-hover:text-background">8248765239</p>
                  </div>
                </div>
                <ArrowRight className="group-hover:text-background group-hover:translate-x-2 transition-all" />
              </a>

              <a 
                href="https://linkedin.com/in/gowsalya-d-6b19b4281" 
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between p-8 bg-secondary rounded-2xl hover:bg-accent transition-colors duration-500"
              >
                <div className="flex items-center gap-6">
                  <div className="p-4 bg-background rounded-full group-hover:bg-white/10 transition-colors">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="group-hover:text-background"
                    >
                      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                      <rect width="4" height="12" x="2" y="9" />
                      <circle cx="4" cy="4" r="2" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm font-bold uppercase tracking-widest text-foreground/40 group-hover:text-background/60">LinkedIn</p>
                    <p className="text-xl font-bold group-hover:text-background">in/gowsalya-d</p>
                  </div>
                </div>
                <ArrowRight className="group-hover:text-background group-hover:translate-x-2 transition-all" />
              </a>
            </div>
          </div>

          {/* Minimal Form Placeholder */}
          <div className="p-8 md:p-12 bg-secondary rounded-[2rem] border border-white/5">
             <form className="flex flex-col gap-8">
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-foreground/40 px-2">Your Name</label>
                  <input type="text" placeholder="John Doe" className="bg-background border-none rounded-xl p-4 focus:ring-2 focus:ring-accent outline-none" />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-foreground/40 px-2">Your Email</label>
                  <input type="email" placeholder="john@example.com" className="bg-background border-none rounded-xl p-4 focus:ring-2 focus:ring-accent outline-none" />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-foreground/40 px-2">Message</label>
                  <textarea rows={4} placeholder="Hello, I'd like to talk about..." className="bg-background border-none rounded-xl p-4 focus:ring-2 focus:ring-accent outline-none resize-none"></textarea>
                </div>
                <button className="w-full py-5 bg-accent text-background rounded-xl font-bold text-lg hover:scale-[1.02] transition-transform">
                  Send Message
                </button>
             </form>
          </div>
        </div>
      </div>

      {/* Decorative background element */}
      <div className="absolute bottom-[-10%] left-[-10%] w-[50%] h-[50%] bg-accent/5 rounded-full blur-[150px] pointer-events-none" />
    </section>
  );
}
