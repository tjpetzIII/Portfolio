import { profile } from "@/lib/data";
import SectionHeading from "./SectionHeading";

export default function Contact() {
  return (
    <section id="contact" className="pt-14 md:pt-20 pb-6">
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
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="font-semibold">
              LinkedIn
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
        </div>

        <p className="mt-24 text-sm text-muted">
          &#169; {new Date().getFullYear()} {profile.name}
        </p>
      </div>
    </section>
  );
}
