export default function SectionHeading({ title }: { title: string }) {
  return (
    <h2 className="font-display text-4xl md:text-5xl font-extrabold tracking-tight leading-none mb-10">
      {title}
    </h2>
  );
}
