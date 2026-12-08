import { activities } from "@/lib/data";
import SectionHeading from "./SectionHeading";

export default function Activities() {
  return (
    <section id="activities" className="py-14 md:py-20">
      <div className="max-w-5xl mx-auto px-4">
        <SectionHeading title="Other activities" />
        <div className="grid sm:grid-cols-2 gap-x-12 gap-y-10">
          {activities.map((activity) => (
            <div key={activity.title} className="max-w-[48ch]">
              <p className="text-sm text-muted">{activity.category}</p>
              <h3 className="font-display text-2xl font-bold leading-tight mt-1 mb-2">
                {activity.title}
              </h3>
              <p className="text-muted leading-relaxed">{activity.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
