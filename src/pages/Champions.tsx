import { PageHeader, SiteLayout } from "@/components/site/Layout";
import { useSeo } from "@/seo";
import { champions } from "@/lib/site-data";
import champion1 from "@/assets/champion-1.jpg";
import champion2 from "@/assets/champion-2.jpg";
import champion3 from "@/assets/champion-3.jpg";

const imgs = { champion1, champion2, champion3 };

const bodies = [
  "Guinness World Records",
  "India Book of Records",
  "Asia Book of Records",
  "Mind Sports Council of India",
];

export default function Champions() {
  useSeo({
    title: "Champions — Record holders trained at Memory Academy",
    description:
      "Meet the Memory Academy students who hold Guinness, India Book of Records, Asia Book of Records, and Mind Sports Council of India titles.",
    ogDescription: "Record-holders trained at Memory Academy.",
  });
  return (
    <SiteLayout>
      <PageHeader
        eyebrow="Our champions"
        title={<>Every year our students <span className="text-saffron">rewrite the record book.</span></>}
        intro="These are just a few of the 40+ record holders trained on campus. Your child could be next."
      />
      <section className="mx-auto max-w-7xl px-5 py-16 md:px-8">
        <div className="flex flex-wrap gap-2">
          {bodies.map((b) => (
            <span key={b} className="rounded-full border border-border bg-card px-3 py-1 text-xs font-semibold text-ink/80">{b}</span>
          ))}
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {[...champions, ...champions].map((c, i) => (
            <figure key={i} className="overflow-hidden rounded-3xl border border-border bg-card">
              <div className="aspect-[4/5] overflow-hidden bg-ivory">
                <img src={imgs[c.img]} alt={c.name} width={800} height={1000} loading="lazy" className="h-full w-full object-cover" />
              </div>
              <figcaption className="p-5">
                <p className="font-display text-lg font-bold text-ink">{c.name}</p>
                <p className="text-xs text-muted-foreground">{c.age}</p>
                <p className="mt-3 text-sm text-ink/80">{c.record}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
    </SiteLayout>
  );
}
