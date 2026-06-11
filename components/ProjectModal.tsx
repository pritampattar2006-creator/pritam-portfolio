"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { HiXMark } from "react-icons/hi2";
import type { Project } from "@/lib/data";

type ProjectModalProps = {
  project: Project | null;
  onClose: () => void;
};

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="fixed inset-0 z-[110] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="glass-card max-h-[85vh] w-full max-w-2xl overflow-y-auto bg-surface"
            initial={{ opacity: 0, scale: 0.9, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 30 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-56 w-full sm:h-64">
              <Image src={project.image} alt={project.title} fill className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-surface to-transparent" />
              <button
                onClick={onClose}
                className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-black/40 text-xl text-white backdrop-blur-md transition-colors hover:bg-black/60"
                aria-label="Close"
              >
                <HiXMark />
              </button>
            </div>
            <div className="p-6 sm:p-8">
              <h3 className="text-2xl font-bold">{project.title}</h3>
              <p className="mt-1 text-accent">{project.tagline}</p>
              <p className="mt-4 leading-relaxed text-muted">{project.description}</p>
              <div className="mt-6 flex flex-wrap gap-2">
                {project.tech.map((tech) => (
                  <span key={tech} className="tag">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
