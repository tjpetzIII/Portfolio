import type { Metadata } from "next";
import Link from "next/link";
import { GOOGLE_COLORS } from "@/lib/site";

export const metadata: Metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <main className="min-h-[70vh] flex items-center pt-14">
      <div className="max-w-5xl mx-auto px-4 py-16 w-full">
        <p
          className="text-6xl md:text-7xl font-black mb-4 leading-tight"
          style={{ fontFamily: "Arial Black, Arial, sans-serif" }}
          aria-hidden="true"
        >
          {"404".split("").map((char, i) => (
            <span key={i} style={{ color: GOOGLE_COLORS[i % GOOGLE_COLORS.length] }}>
              {char}
            </span>
          ))}
        </p>
        <h1 className="text-xl md:text-2xl font-bold mb-2">
          404. That&apos;s an error.
        </h1>
        <p className="text-sm mb-8" style={{ color: "var(--muted)" }}>
          The page you were looking for doesn&apos;t exist. That&apos;s all we know.
        </p>
        <div className="flex gap-3 flex-wrap">
          <Link
            href="/"
            className="btn-google px-5 py-2 text-sm font-bold"
            style={{ textDecoration: "none" }}
          >
            Back to home &raquo;
          </Link>
          <Link href="/travel" className="btn-classic px-5 py-2 text-sm font-bold">
            See where I&apos;ve traveled
          </Link>
        </div>
      </div>
    </main>
  );
}
