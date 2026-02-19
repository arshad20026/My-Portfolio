"use client";
import { motion } from "framer-motion";
import { Github, Linkedin, Mail, ArrowUpRight } from "lucide-react";

const LeetCodeIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 8.114c1.058-1.134 3.204-1.27 4.43-.278l3.501 2.831c.593.48 1.461.387 1.94-.207a1.384 1.384 0 0 0-.207-1.943l-3.5-2.831c-.8-.647-1.766-1.045-2.774-1.202l2.015-2.158A1.384 1.384 0 0 0 13.483 0zm-2.866 12.815a1.38 1.38 0 0 0-1.38 1.382 1.38 1.38 0 0 0 1.38 1.382H20.79a1.38 1.38 0 0 0 1.38-1.382 1.38 1.38 0 0 0-1.38-1.382z"/>
  </svg>
);

const links = [
  { label: "GitHub", href: "https://github.com/arshad20026", icon: Github, handle: "@arshad20026" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/arshadansari-079b07372", icon: Linkedin, handle: "Mohd Arshad Ansari" },
  { label: "LeetCode", href: "https://leetcode.com/u/arshad0606/", icon: LeetCodeIcon, handle: "arshad0606" },
  { label: "Email", href: "mailto:arshadaansari0606@gmail.com", icon: Mail, handle: "arshadaansari0606@gmail.com" },
];

export default function Contact() {
  return (
    <section id="contact" className="py-32 px-6 bg-surface/30 relative overflow-hidden">
      {/* Big glow */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[600px] h-[600px] bg-accent/5 rounded-full blur-[150px]" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="font-mono text-accent text-xs tracking-widest uppercase mb-8"
        >
          04 / Contact
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="font-display font-extrabold text-5xl md:text-8xl text-white leading-none mb-6"
        >
          Let's build
          <br />
          <span className="text-accent">something.</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="text-[#555] text-lg max-w-md mb-16 font-mono"
        >
          Open to full-time roles, internships, and interesting projects.
          Drop me a message.
        </motion.p>

        {/* Links */}
        <div className="space-y-0 border-t border-border">
          {links.map((link, i) => {
            const Icon = link.icon;
            return (
              <motion.a
                key={link.label}
                href={link.href}
                target={link.label !== "Email" ? "_blank" : undefined}
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="flex items-center justify-between py-6 border-b border-border group hover:bg-white/[0.02] px-2 -mx-2 transition-colors duration-200"
              >
                <div className="flex items-center gap-4">
                  <Icon size={18} className="text-[#444] group-hover:text-accent transition-colors duration-200" />
                  <div>
                    <p className="font-display font-bold text-white text-lg group-hover:text-accent transition-colors duration-200">
                      {link.label}
                    </p>
                    <p className="font-mono text-xs text-[#555]">{link.handle}</p>
                  </div>
                </div>
                <ArrowUpRight
                  size={18}
                  className="text-[#333] group-hover:text-accent transition-all duration-200 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </motion.a>
            );
          })}
        </div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-20 flex flex-col md:flex-row justify-between items-start md:items-center gap-4"
        >
          <p className="font-mono text-xs text-[#333]">
            © 2025 Mohd Arshad Ansari — Built with Next.js & ❤️
          </p>
          <p className="font-mono text-xs text-[#333]">Kanpur, India</p>
        </motion.div>
      </div>
    </section>
  );
}
