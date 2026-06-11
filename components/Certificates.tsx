"use client";

import { useState } from "react";
import { FaArrowUpRightFromSquare } from "react-icons/fa6";
import Reveal from "@/components/ui/Reveal";
import TiltCard from "@/components/ui/TiltCard";
import CertificateModal from "@/components/CertificateModal";
import { certificates, type Certificate } from "@/lib/data";

export default function Certificates() {
  const [selected, setSelected] = useState<Certificate | null>(null);

  return (
    <section id="certificates" className="section">
      <Reveal className="text-center">
        <p className="eyebrow">Achievements</p>
        <h2 className="section-title">Certificates</h2>
      </Reveal>

      <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {certificates.map((cert, i) => (
          <Reveal key={cert.title} delay={i * 0.1}>
            <TiltCard className="h-full">
              <button
                onClick={() => setSelected(cert)}
                className="glass-card flex h-full w-full flex-col items-start p-6 text-left"
              >
                <div className="badge-icon">
                  <cert.icon />
                </div>
                <h3 className="mt-5 text-lg font-bold">{cert.title}</h3>
                <p className="mt-1 text-sm text-accent">{cert.issuer}</p>
                <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-muted">
                  {cert.description}
                </p>
                <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-accent">
                  View Details <FaArrowUpRightFromSquare className="text-xs" />
                </span>
              </button>
            </TiltCard>
          </Reveal>
        ))}
      </div>

      <CertificateModal certificate={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
