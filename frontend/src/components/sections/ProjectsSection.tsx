import SectionHeading from "@/components/common/SectionHeading";
import type { Dict } from "@/lib/i18n";

const projectImages = [
  "/images/project/pro1.webp",
  "/images/project/pro3.webp",
  "/images/project/pro2.webp",
];

export default function ProjectsSection({ d }: { d: Dict }) {
  const p = d.projects;

  return (
    <section id="projects" className="container-x scroll-mt-20 py-12">
      <SectionHeading eyebrow={p.eyebrow} title={p.title} />

      <div className="grid gap-4 md:grid-cols-3">
        {p.items.map((i, idx) => (
          <article
            key={i.name}
            className="group relative flex h-56 flex-col justify-end overflow-hidden rounded-2xl bg-cover bg-center p-4 text-white"
            style={{
              backgroundImage: `url('${
                projectImages[idx % projectImages.length]
              }')`,
            }}
          >
            {/* لایه تاریک برای خوانایی متن */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent transition-all duration-300 group-hover:from-black/95" />

            {/* محتوای کارت */}
            <div className="relative z-10">
              <h3 className="font-semibold text-lg">{i.name}</h3>
              <p className="text-xs text-white/80">{i.desc}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
