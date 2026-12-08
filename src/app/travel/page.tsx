import type { Metadata } from "next";
import Travel from "@/components/Travel";
import { siteName } from "@/lib/site";

const title = "Travel";
const description = "Places I've explored around the world.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: {
    type: "website",
    siteName,
    title: `${title} · ${siteName}`,
    description,
    url: "/travel",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: `${title} · ${siteName}`,
    description,
  },
};

export default function TravelPage() {
  return (
    <main>
      <Travel />
      <footer className="max-w-5xl mx-auto px-4 pb-10">
        <p className="pt-6 border-t border-border text-sm text-muted">&#169; {new Date().getFullYear()} {siteName}</p>
      </footer>
    </main>
  );
}
