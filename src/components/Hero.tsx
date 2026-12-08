import Image from "next/image";
import { profile } from "@/lib/data";
import FlapText from "./FlapText";

export default function Hero() {
  return (
    <section id="about" className="min-h-[92vh] flex items-center pt-14">
      <div className="max-w-5xl mx-auto px-4 py-16 w-full">
        <div className="flex flex-col-reverse md:flex-row md:items-end md:justify-between gap-8">
          <div>
            <h1 className="text-[clamp(2.6rem,10vw,5.5rem)] leading-none mb-6">
              <FlapText text={profile.name} />
            </h1>
            <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-muted">
              {profile.title}
            </h2>
          </div>
          <div className="shrink-0 w-28 h-28 md:w-40 md:h-40 overflow-hidden rounded-md">
            <Image
              src="/images/personalPicture.png"
              alt={profile.name}
              width={160}
              height={160}
              className="object-cover object-top w-full h-full"
              priority
            />
          </div>
        </div>

        <p className="mt-8 text-lg max-w-[60ch] leading-relaxed">{profile.bio}</p>

        <p className="mt-4 flex items-center gap-2 text-muted">
          <span
            aria-hidden="true"
            className="inline-block w-2 h-2 rounded-full bg-accent-secondary"
          />
          {profile.location}
        </p>

        <div className="mt-10 flex gap-3 flex-wrap">
          <a href="#experience" className="btn-primary">
            View my work
          </a>
          <a href={`mailto:${profile.email}`} className="btn-secondary">
            Get in touch
          </a>
        </div>
      </div>
    </section>
  );
}
