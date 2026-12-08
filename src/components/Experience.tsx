import { experiences } from "@/lib/data";
import SectionHeading from "./SectionHeading";

export default function Experience() {
  return (
    <section id="experience" className="py-14 md:py-20">
      <div className="max-w-5xl mx-auto px-4">
        <SectionHeading title="Work experience" />
        <ol className="border-t border-border">
          {experiences.map((exp) => (
            <li
              key={`${exp.company}-${exp.role}`}
              className="grid md:grid-cols-[13rem_1fr] gap-x-8 gap-y-2 py-8 border-b border-border"
            >
              <div className="text-sm text-muted">
                <p className="font-semibold text-foreground">{exp.period}</p>
                <p>{exp.location}</p>
              </div>
              <div className="max-w-[65ch]">
                <h3 className="font-display text-2xl font-bold leading-tight">{exp.role}</h3>
                <p className="font-semibold text-accent">{exp.company}</p>
                <p className="mt-3 text-muted leading-relaxed">{exp.description}</p>
                <p className="mt-3 text-sm font-medium">{exp.skills.join(" · ")}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
