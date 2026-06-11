import { FaGraduationCap, FaLocationDot } from "react-icons/fa6";
import Reveal from "@/components/ui/Reveal";
import TiltCard from "@/components/ui/TiltCard";
import StatsCounters from "@/components/StatsCounters";
import { profile } from "@/lib/data";

export default function About() {
  return (
    <section id="about" className="section">
      <Reveal className="text-center">
        <p className="eyebrow">About Me</p>
        <h2 className="section-title">Get to Know Me</h2>
      </Reveal>

      <div className="mt-16 grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:items-center">
        <Reveal direction="left">
          <TiltCard intensity={6}>
            <div className="glass-card p-8">
              <p className="text-lg leading-relaxed text-muted">{profile.bio}</p>
              <div className="mt-6 flex flex-wrap gap-4 text-sm text-muted">
                <span className="flex items-center gap-2">
                  <FaLocationDot className="text-accent" /> {profile.location}
                </span>
                <span className="flex items-center gap-2">
                  <FaGraduationCap className="text-accent" /> {profile.role}
                </span>
              </div>
            </div>
          </TiltCard>
        </Reveal>

        <Reveal direction="right" delay={0.1}>
          <StatsCounters />
        </Reveal>
      </div>
    </section>
  );
}
