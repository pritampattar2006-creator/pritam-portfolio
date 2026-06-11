import Reveal from "@/components/ui/Reveal";
import { education } from "@/lib/data";

export default function Education() {
  return (
    <section id="education" className="section">
      <Reveal className="text-center">
        <p className="eyebrow">My Journey</p>
        <h2 className="section-title">Education</h2>
      </Reveal>

      <div className="relative mx-auto mt-16 max-w-3xl">
        <div className="absolute left-4 top-0 bottom-0 w-px bg-gradient-to-b from-accent via-accent-2 to-transparent sm:left-1/2" />

        <div className="space-y-10">
          {education.map((item, i) => (
            <Reveal key={item.title} delay={i * 0.1} direction={i % 2 === 0 ? "left" : "right"}>
              <div
                className={`relative flex flex-col gap-4 pl-12 sm:flex-row sm:items-center sm:gap-0 sm:pl-0 ${
                  i % 2 === 0 ? "sm:flex-row" : "sm:flex-row-reverse"
                }`}
              >
                <span
                  className={`absolute left-2.5 top-1.5 h-4 w-4 rounded-full border-2 border-background sm:left-1/2 sm:-translate-x-1/2 ${
                    item.active
                      ? "bg-accent shadow-[0_0_0_6px_rgba(0,229,255,0.15)]"
                      : "bg-accent-2"
                  }`}
                />
                <div className="glass-card flex-1 p-6 sm:max-w-[calc(50%-2rem)]">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <h3 className="text-lg font-bold">{item.title}</h3>
                    <span className="tag">{item.period}</span>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{item.description}</p>
                </div>
                <div className="hidden sm:block sm:flex-1" />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
