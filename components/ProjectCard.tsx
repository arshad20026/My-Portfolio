"use client";
import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { Github, ArrowUpRight } from "lucide-react";
import { Project } from "@/types";

interface Props {
  project: Project;
  index: number;
}

export default function ProjectCard({ project, index }: Props) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 12;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * -12;
    setTilt({ x, y });
  };

  const handleMouseLeave = () => setTilt({ x: 0, y: 0 });

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, delay: index * 0.12 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(1000px) rotateX(${tilt.y}deg) rotateY(${tilt.x}deg)`,
        transition: "transform 0.15s ease-out",
      }}
      className={`relative group bg-surface border border-border p-8 cursor-default
        hover:border-accent/40 transition-colors duration-300
        ${project.featured ? "lg:col-span-1" : ""}`}
    >
      {/* Featured tag */}
      {project.featured && (
        <span className="font-mono text-[10px] text-accent tracking-widest uppercase mb-4 block">
          ✦ Featured
        </span>
      )}

      {/* Number */}
      <div className="font-display font-extrabold text-[80px] leading-none text-border select-none absolute top-4 right-6 group-hover:text-accent/10 transition-colors duration-300">
        {String(index + 1).padStart(2, "0")}
      </div>

      <h3 className="font-display font-bold text-2xl text-white mb-3 group-hover:text-accent transition-colors duration-300">
        {project.title}
      </h3>

      <p className="text-[#666] text-sm leading-relaxed mb-6 max-w-sm">
        {project.description}
      </p>

      {/* Tech pills */}
      <div className="flex flex-wrap gap-2 mb-8">
        {project.tech.map((t) => (
          <span
            key={t}
            className="font-mono text-[11px] text-[#555] border border-border px-2 py-1 hover:border-accent/40 hover:text-accent transition-colors duration-200"
          >
            {t}
          </span>
        ))}
      </div>

      {/* GitHub link */}
      <a
        href={project.github}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 font-mono text-sm text-[#666] hover:text-accent transition-colors duration-200 border-b border-transparent hover:border-accent pb-0.5"
      >
        <Github size={14} />
        View source
        <ArrowUpRight size={13} />
      </a>
    </motion.div>
  );
}
