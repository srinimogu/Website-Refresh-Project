import { PageHeader, SiteLayout } from "@/components/site/Layout";
import { useSeo } from "@/seo";
import heroStudent from "@/assets/hero-student.jpg";
import summerCamp from "@/assets/summer-camp.jpg";
import champion1 from "@/assets/champion-1.jpg";
import champion2 from "@/assets/champion-2.jpg";
import champion3 from "@/assets/champion-3.jpg";

export default function Gallery() {
  useSeo({
    title: "Gallery — Memory Academy",
    description: "Moments from classes, camps, and record days at Memory Academy Karimnagar.",
    ogDescription: "Moments from classes, camps, and record days.",
  });
  const items = [
    { src: heroStudent, caption: "Alpha Memory Training", tall: true },
    { src: summerCamp, caption: "Summer camp — abacus batch" },
    { src: champion1, caption: "Cube solve session" },
    { src: champion2, caption: "Memory grid drills", tall: true },
    { src: champion3, caption: "Record day" },
    { src: summerCamp, caption: "Concentration circle" },
    { src: heroStudent, caption: "One-on-one coaching" },
    { src: champion2, caption: "Speed maths sprint" },
  ];
  return (
    <SiteLayout>
      <PageHeader eyebrow="Gallery" title="Everyday life at the academy." />
      <section className="mx-auto max-w-7xl px-5 py-16 md:px-8">
        <div className="columns-1 gap-4 sm:columns-2 md:columns-3">
          {items.map((it, i) => (
            <figure key={i} className="mb-4 break-inside-avoid overflow-hidden rounded-2xl border border-border bg-card">
              <img src={it.src} alt={it.caption} loading="lazy" className={`w-full object-cover ${it.tall ? "aspect-[3/4]" : "aspect-square"}`} />
              <figcaption className="px-4 py-3 text-xs text-muted-foreground">{it.caption}</figcaption>
            </figure>
          ))}
        </div>
      </section>
    </SiteLayout>
  );
}
