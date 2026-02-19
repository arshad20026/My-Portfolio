"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { skills } from "@/lib/data";

const categories = ["All", "Languages", "Frontend", "Backend", "Databases", "DevOps"];

const DEVICON_BASE = "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons";

function SkillIcon({ name, icon }: { name: string; icon: string }) {
  return (
    <motion.div
      whileHover={{ y: -4, scale: 1.05 }}
      transition={{ duration: 0.2 }}
      className="flex flex-col items-center gap-2 p-4 border border-border hover:border-accent/40 transition-colors duration-200 group bg-surface"
    >
      <img
        src={`${DEVICON_BASE}/${icon}/${icon}-original.svg`}
        alt={name}
        width={36}
        height={36}
        className="opacity-70 group-hover:opacity-100 transition-opacity duration-200"
        onError={(e) => {
          // fallback to plain version
          const target = e.target as HTMLImageElement;
          target.src = `${DEVICON_BASE}/${icon}/${icon}-plain.svg`;
        }}
      />
      <span className="font-mono text-[11px] text-[#555] group-hover:text-accent transition-colors duration-200">
        {name}
      </span>
    </motion.div>
  );
}

// Marquee row for continuous scroll
function MarqueeRow({ items, reverse }: { items: typeof skills; reverse?: boolean }) {
  const doubled = [...items, ...items];
  return (
    <div className="overflow-hidden py-3">
      <div
        className={`flex gap-4 w-max ${
          reverse ? "animate-marquee-reverse" : "animate-marquee"
        }`}
      >
        {doubled.map((skill, i) => (
          <div key={`${skill.name}-${i}`} className="flex-shrink-0">
            <SkillIcon name={skill.name} icon={skill.icon} />
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Skills() {
  const [active, setActive] = useState("All");

  const filtered =
    active === "All" ? skills : skills.filter((s) => s.category === active);

  return (
    <section id="skills" className="py-32 px-6 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        className="font-mono text-accent text-xs tracking-widest uppercase mb-4"
      >
        03 / Skills
      </motion.div>

      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="font-display font-extrabold text-4xl md:text-6xl text-white mb-16"
      >
        My Stack.
      </motion.h2>

      {/* Marquee rows (always scrolling) */}
      <div className="mb-16 -mx-6 overflow-hidden">
        <MarqueeRow items={skills.slice(0, 10)} />
        <MarqueeRow items={skills.slice(10)} reverse />
      </div>

      {/* Filter tabs */}
      <div className="flex flex-wrap gap-3 mb-10">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActive(cat)}
            className={`font-mono text-xs px-4 py-2 border transition-all duration-200 ${
              active === cat
                ? "border-accent text-accent bg-accent/5"
                : "border-border text-[#555] hover:border-accent/40 hover:text-white"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grid */}
      <motion.div
        layout
        className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-3"
      >
        {filtered.map((skill, i) => (
          <motion.div
            key={skill.name}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3, delay: i * 0.03 }}
          >
            <SkillIcon name={skill.name} icon={skill.icon} />
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
