"use client";

import { AnimatePresence, motion } from "framer-motion";
import { HiXMark } from "react-icons/hi2";
import type { Certificate } from "@/lib/data";

type CertificateModalProps = {
  certificate: Certificate | null;
  onClose: () => void;
};

export default function CertificateModal({ certificate, onClose }: CertificateModalProps) {
  return (
    <AnimatePresence>
      {certificate && (
        <motion.div
          className="fixed inset-0 z-[110] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="glass-card relative w-full max-w-md bg-surface p-8 text-center"
            initial={{ opacity: 0, scale: 0.85, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 30 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={onClose}
              className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-lg transition-colors hover:border-accent/50 hover:text-accent"
              aria-label="Close"
            >
              <HiXMark />
            </button>
            <div className="badge-icon mx-auto">
              <certificate.icon />
            </div>
            <h3 className="mt-6 text-2xl font-bold">{certificate.title}</h3>
            <p className="mt-1 text-accent">{certificate.issuer}</p>
            <p className="mt-4 leading-relaxed text-muted">{certificate.description}</p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
