type SectionHeadingProps = {
  title: string;
  /** Use 1 when the section is a page of its own (e.g. Travel). */
  level?: 1 | 2;
};

export default function SectionHeading({ title, level = 2 }: SectionHeadingProps) {
  const Tag = level === 1 ? "h1" : "h2";
  return (
    <Tag className="font-display text-4xl md:text-5xl font-extrabold tracking-tight leading-none mb-8 md:mb-10">
      {title}
    </Tag>
  );
}
