import Reveal from "@/components/ui/Reveal";
import TiltCard from "@/components/ui/TiltCard";
import { skills } from "@/lib/data";

export default function Skills() {
  return (
    <section id="skills" className="section">
      <Reveal className="text-center">
        <p className="eyebrow">What I Do</p>
        <h2 className="section-title">Skills &amp; Expertise</h2>
      </Reveal>

      <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 max-w-5xl mx-auto">
        {skills.map((skill, i) => (
          <Reveal key={skill.title} delay={i * 0.1}>
            <TiltCard className="h-full">
              <div className="glass-card flex h-full flex-col p-6">
                <div className="badge-icon">
                  <skill.icon />
                </div>
                <h3 className="mt-5 text-lg font-bold">{skill.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{skill.description}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {skill.tags.map((tag) => (
                    <span key={tag} className="tag">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </TiltCard>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
