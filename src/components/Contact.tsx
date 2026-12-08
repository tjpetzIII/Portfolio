import { profile } from "@/lib/data";
import SectionHeading from "./SectionHeading";

export default function Contact() {
  return (
    <section id="contact" className="pt-20 pb-10">
      <div className="max-w-5xl mx-auto px-4">
        <SectionHeading title="Get in touch" />
        <div className="max-w-[60ch]">
          <p className="text-lg leading-relaxed mb-8">
            I&apos;m always open to new opportunities, collaborations, or just a
            good conversation. My inbox is always open.
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <a href={`mailto:${profile.email}`} className="btn-primary">
              Say hello
            </a>
            <a href={profile.github} target="_blank" rel="noopener noreferrer" className="font-semibold">
              GitHub
            </a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="font-semibold">
              LinkedIn
            </a>
          </div>
        </div>

        <footer className="mt-24 pt-6 border-t border-border text-sm text-muted">
          <p>&#169; {new Date().getFullYear()} {profile.name}</p>
        </footer>
      </div>
    </section>
  );
}
