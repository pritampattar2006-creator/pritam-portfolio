"use client";

import { AnimatePresence, motion } from "framer-motion";
import { HiXMark } from "react-icons/hi2";
import Image from "next/image";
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
            className="glass-card relative w-full max-w-lg bg-surface p-8 text-center"
            initial={{ opacity: 0, scale: 0.85, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 30 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close button */}
            <button
              onClick={onClose}
              className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-lg transition-colors hover:border-accent/50 hover:text-accent"
              aria-label="Close"
            >
              <HiXMark />
            </button>

            {/* Icon badge */}
            <div className="badge-icon mx-auto">
              <certificate.icon />
            </div>

            {/* Title & Issuer */}
            <h3 className="mt-6 text-2xl font-bold">{certificate.title}</h3>
            <p className="mt-1 text-accent">{certificate.issuer}</p>
            <p className="mt-4 leading-relaxed text-muted">{certificate.description}</p>

            {/* Certificate Image */}
            <div className="mt-6">
              {certificate.image ? (
                <div className="relative w-full overflow-hidden rounded-xl border border-white/10">
                  <Image
                    src={certificate.image}
                    alt={`${certificate.title} certificate`}
                    width={600}
                    height={420}
                    className="w-full object-contain"
                    style={{ maxHeight: "360px" }}
                  />
                </div>
              ) : (
                <div className="flex h-40 w-full flex-col items-center justify-center rounded-xl border border-dashed border-white/20 text-muted">
                  <certificate.icon className="text-3xl opacity-30" />
                  <p className="mt-2 text-sm opacity-50">Certificate image not uploaded yet</p>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
