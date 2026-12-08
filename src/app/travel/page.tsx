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
      <footer className="text-center text-muted text-xs py-8 border-t border-border">
        Built with Next.js &amp; Tailwind CSS
      </footer>
    </main>
  );
}
