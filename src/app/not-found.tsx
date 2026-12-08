import type { Metadata } from "next";
import Link from "next/link";
import FlapText from "@/components/FlapText";

export const metadata: Metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <main id="main" tabIndex={-1} className="min-h-[70vh] flex items-center pt-14 focus:outline-none">
      <div className="max-w-5xl mx-auto px-4 py-16 w-full">
        <p className="text-[clamp(3rem,12vw,6rem)] leading-none mb-8" aria-hidden="true">
          <FlapText text="404" />
        </p>
        <h1 className="font-display text-4xl md:text-5xl font-extrabold tracking-tight mb-3">
          This page doesn&apos;t exist
        </h1>
        <p className="text-lg text-muted mb-10">
          The link may be broken, or the page may have moved.
        </p>
        <div className="flex gap-3 flex-wrap">
          <Link href="/" className="btn-primary">
            Back to home
          </Link>
          <Link href="/travel" className="btn-secondary">
            See where I&apos;ve traveled
          </Link>
        </div>
      </div>
    </main>
  );
}
