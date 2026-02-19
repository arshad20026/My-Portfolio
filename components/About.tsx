"use client";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { education, certifications } from "@/lib/data";

const stats = [
  { value: "3+", label: "Projects Shipped" },
  { value: "2", label: "AI Projects" },
  { value: "15+", label: "Technologies" },
  { value: "2026", label: "MCA Graduate" },
];

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-32 px-6 max-w-7xl mx-auto" ref={ref}>
      {/* Section label */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={inView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.5 }}
        className="font-mono text-accent text-xs tracking-widest uppercase mb-12"
      >
        01 / About
      </motion.div>

      <div className="grid lg:grid-cols-2 gap-20 items-start">
        {/* Left: Bio */}
        <div>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display font-bold text-4xl md:text-5xl text-white leading-tight mb-8"
          >
            I build things
            <br />
            <span className="text-accent">that work.</span>
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-4 text-[#888] leading-relaxed"
          >
            <p>
              I'm a Full Stack Software Engineer based in Kanpur, India. I specialize
              in building scalable, production-ready web applications — from fintech
              platforms with real-time WebSocket systems to AI-powered tools that
              actually ship.
            </p>
            <p>
              My stack centers around Next.js, React, TypeScript, and Node.js — with
              strong experience in AI integration (Google Gemini API), cloud deployment
              on AWS, and database design with both PostgreSQL and MongoDB.
            </p>
            <p>
              Currently pursuing my MCA at Rama University while actively building
              and shipping real projects. I learn by doing — every project here
              is something I built from scratch.
            </p>
          </motion.div>

          {/* Education */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-10"
          >
            <p className="font-mono text-xs text-[#555] tracking-widest uppercase mb-4">Education</p>
            <div className="space-y-4">
              {education.map((edu, i) => (
                <div key={i} className="border-l-2 border-border pl-4">
                  <p className="text-white font-display font-semibold text-sm">{edu.degree}</p>
                  <p className="text-[#888] text-sm">{edu.school}</p>
                  <p className="font-mono text-xs text-accent mt-1">{edu.year}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Right: Stats + Certifications */}
        <div>
          {/* Stats grid */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid grid-cols-2 gap-px bg-border mb-12"
          >
            {stats.map((stat, i) => (
              <div key={i} className="bg-bg p-8">
                <p className="font-display font-extrabold text-5xl text-accent">{stat.value}</p>
                <p className="text-[#666] text-sm mt-1 font-mono">{stat.label}</p>
              </div>
            ))}
          </motion.div>

          {/* Certifications */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.35 }}
          >
            <p className="font-mono text-xs text-[#555] tracking-widest uppercase mb-4">Certifications</p>
            <div className="space-y-3">
              {certifications.map((cert, i) => (
                <div key={i} className="flex items-start gap-3">
                  <span className="text-accent mt-1 text-xs">✦</span>
                  <p className="text-[#888] text-sm leading-relaxed">{cert}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
