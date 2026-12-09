import Badge from './Badge';

export default function SectionHeading({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className="mb-8 space-y-3">
      <Badge>{eyebrow}</Badge>
      <h2 className="text-2xl font-bold sm:text-3xl">{title}</h2>
    </div>
  );
}
