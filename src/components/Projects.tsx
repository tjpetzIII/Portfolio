import { projects } from "@/lib/data";
import SectionHeading from "./SectionHeading";

export default function Projects() {
  return (
    <section id="projects" className="py-20">
      <div className="max-w-5xl mx-auto px-4">
        <SectionHeading title="Personal projects" />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {projects.map((project) => (
            <div
              key={project.name}
              className="bg-card border border-border rounded-lg p-6 flex flex-col"
            >
              <h3 className="font-display text-2xl font-bold leading-tight mb-2">{project.name}</h3>
              <p className="text-muted leading-relaxed flex-1 mb-5">{project.description}</p>
              <p className="text-sm font-medium mb-4">{project.tech.join(" · ")}</p>
              <div className="flex gap-5 text-sm font-semibold">
                {project.github && (
                  <a href={project.github} target="_blank" rel="noopener noreferrer">
                    Source code
                  </a>
                )}
                {project.live && (
                  <a href={project.live} target="_blank" rel="noopener noreferrer">
                    Live site
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
