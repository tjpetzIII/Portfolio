import { certifications } from "@/lib/data";
import SectionHeading from "./SectionHeading";

export default function Certifications() {
  return (
    <section id="certifications" className="py-14 md:py-20">
      <div className="max-w-5xl mx-auto px-4">
        <SectionHeading title="Certifications" />
        <ul className="border-t border-border">
          {certifications.map((cert) => (
            <li
              key={cert.name}
              className="grid md:grid-cols-[13rem_1fr] gap-x-8 gap-y-1 py-6 border-b border-border"
            >
              <div className="text-sm text-muted">
                <p className="font-semibold text-foreground">{cert.date}</p>
                {cert.credentialId && <p>{cert.credentialId}</p>}
              </div>
              <div>
                <h3 className="font-display text-2xl font-bold leading-tight">{cert.name}</h3>
                <p className="text-muted">{cert.issuer}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
