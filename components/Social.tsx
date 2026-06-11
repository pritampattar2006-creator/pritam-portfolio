import Reveal from "@/components/ui/Reveal";
import TiltCard from "@/components/ui/TiltCard";
import { socials } from "@/lib/data";

export default function Social() {
  return (
    <section id="social" className="section">
      <Reveal className="text-center">
        <p className="eyebrow">Stay Connected</p>
        <h2 className="section-title">Find Me Online</h2>
      </Reveal>

      <div className="mt-16 grid gap-6 sm:grid-cols-3">
        {socials.map((social, i) => (
          <Reveal key={social.name} delay={i * 0.1}>
            <TiltCard className="h-full">
              <a
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-card flex h-full flex-col items-center gap-4 p-8 text-center"
              >
                <div className="badge-icon">
                  <social.icon />
                </div>
                <h3 className="text-lg font-bold">{social.name}</h3>
                <p className="text-sm text-muted">{social.description}</p>
              </a>
            </TiltCard>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
