"use client";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { ArrowDown } from "lucide-react";
import Image from "next/image";

const FloatingObject = dynamic(() => import("./FloatingObject"), { ssr: false });

const roles = [
  "Full Stack Engineer.",
  "React Developer.",
  "Next.js Enthusiast.",
  "AI Builder.",
  "Problem Solver.",
];

function TypingText() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = roles[roleIndex];
    let timeout: NodeJS.Timeout;

    if (!deleting && displayed.length < current.length) {
      timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 60);
    } else if (!deleting && displayed.length === current.length) {
      timeout = setTimeout(() => setDeleting(true), 1800);
    } else if (deleting && displayed.length > 0) {
      timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 35);
    } else if (deleting && displayed.length === 0) {
      setDeleting(false);
      setRoleIndex((i) => (i + 1) % roles.length);
    }

    return () => clearTimeout(timeout);
  }, [displayed, deleting, roleIndex]);

  return (
    <span className="text-accent font-display">
      {displayed}
      <span className="animate-pulse">|</span>
    </span>
  );
}

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden pt-20">
      {/* Background grid */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Glow blob */}
      <div className="absolute top-1/3 right-1/4 w-[500px] h-[500px] bg-accent/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 w-full grid lg:grid-cols-2 gap-12 items-center">
        {/* Left */}
        <div>
          {/* Small avatar + status */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="mb-8 flex items-center gap-4"
          >
            <div className="relative w-14 h-14 flex-shrink-0">
              <div className="absolute inset-0 rounded-full bg-accent/30 blur-md scale-110" />
              <div className="absolute inset-0 rounded-full border-2 border-accent z-10" />
              <div className="relative w-full h-full rounded-full overflow-hidden z-20"
                style={{ filter: "contrast(1.1) saturate(0.85) brightness(1.05)" }}>
                <Image
                  src="/arshad.jpeg"
                  alt="Mohd Arshad Ansari"
                  fill
                  className="object-cover object-top"
                  priority
                />
                <div className="absolute inset-0 rounded-full bg-gradient-to-br from-accent/10 via-transparent to-bg/40 z-10" />
              </div>
              {/* Green dot */}
              <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-bg z-30" />
            </div>
            <div>
              <div className="font-mono text-accent text-xs tracking-widest uppercase">✦ Available for work</div>
              <div className="font-mono text-[#555] text-xs mt-0.5">Kanpur, India</div>
            </div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display font-extrabold text-5xl md:text-7xl leading-[1.05] text-white mb-4"
          >
            Mohd<br />Arshad<br />
            <span className="text-[#3d3d3d]">Ansari.</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="font-display text-2xl md:text-3xl font-semibold mb-6 h-10"
          >
            <TypingText />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="text-[#888] text-lg max-w-md leading-relaxed mb-10"
          >
            I build things that work — scalable web apps, AI tools, and real-time systems.
          </motion.p>

          {/* Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="flex flex-wrap gap-4 mb-6"
          >
            <button
              onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
              className="bg-accent text-bg font-display font-bold px-8 py-3 hover:bg-orange-500 transition-colors duration-200 cursor-pointer"
            >
              See my work
            </button>
            <a
              href="https://github.com/arshad20026"
              target="_blank"
              rel="noopener noreferrer"
              className="border border-border text-white font-display font-semibold px-8 py-3 hover:border-accent hover:text-accent transition-all duration-200"
            >
              GitHub ↗
            </a>
          </motion.div>

          {/* LeetCode */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.55 }}
          >
            <a
              href="https://leetcode.com/u/arshad0606/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-mono text-sm text-[#666] hover:text-[#FFA116] transition-colors duration-200 group"
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="#FFA116">
                <path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 8.114c1.058-1.134 3.204-1.27 4.43-.278l3.501 2.831c.593.48 1.461.387 1.94-.207a1.384 1.384 0 0 0-.207-1.943l-3.5-2.831c-.8-.647-1.766-1.045-2.774-1.202l2.015-2.158A1.384 1.384 0 0 0 13.483 0zm-2.866 12.815a1.38 1.38 0 0 0-1.38 1.382 1.38 1.38 0 0 0 1.38 1.382H20.79a1.38 1.38 0 0 0 1.38-1.382 1.38 1.38 0 0 0-1.38-1.382z"/>
              </svg>
              <span>LeetCode — arshad0606 ↗</span>
            </a>
          </motion.div>
        </div>

        {/* Right: Avatar blended with 3D */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
          className="w-full h-[400px] lg:h-[550px] relative"
        >
          {/* Large avatar behind 3D */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0">
            <div className="relative w-64 h-64 lg:w-80 lg:h-80">
              <div className="absolute inset-0 rounded-full bg-accent/8 blur-3xl scale-125" />
              <div className="absolute inset-2 rounded-full border border-accent/15" />
              <div className="absolute inset-6 rounded-full border border-accent/8" />
              <div
                className="absolute inset-0 rounded-full overflow-hidden"
                style={{
                  filter: "contrast(1.08) saturate(0.6) brightness(0.55)",
                  maskImage: "radial-gradient(circle at 50% 40%, black 35%, rgba(0,0,0,0.5) 55%, transparent 72%)",
                  WebkitMaskImage: "radial-gradient(circle at 50% 40%, black 35%, rgba(0,0,0,0.5) 55%, transparent 72%)",
                }}
              >
                <Image
                  src="/arshad.jpeg"
                  alt="Mohd Arshad Ansari"
                  fill
                  className="object-cover object-top scale-110"
                  priority
                />
              </div>
              <div className="absolute inset-0 rounded-full bg-gradient-to-b from-transparent via-bg/10 to-bg/90" />
            </div>
          </div>

          {/* 3D on top */}
          <div className="relative z-10 w-full h-full opacity-80">
            <FloatingObject />
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[#555]"
      >
        <span className="font-mono text-xs tracking-widest">SCROLL</span>
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 1.5 }}>
          <ArrowDown size={16} />
        </motion.div>
      </motion.div>
    </section>
  );
}
