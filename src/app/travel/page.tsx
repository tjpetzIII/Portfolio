import Travel from "@/components/Travel";
import { pageMetadata } from "@/lib/site";

const title = "Travel";
const description = "Places I've explored around the world.";

export const metadata = pageMetadata({
  title,
  description,
  path: "/travel",
});

export default function TravelPage() {
  return (
    <main>
      <Travel />
    </main>
  );
}
