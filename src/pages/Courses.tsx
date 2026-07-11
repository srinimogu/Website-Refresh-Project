import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { PageHeader, SiteLayout } from "@/components/site/Layout";
import { useSeo } from "@/seo";
import { programs } from "@/lib/site-data";

export default function Courses() {
  useSeo({
    title: "Courses — 16 programs at Memory Academy",
    description:
      "Sixteen skill programs across Memory & Mind, Academic, and Special tracks. Alpha Memory Training, Vedic Maths, Abacus, Speed Learning, and more.",
    ogDescription: "Explore the 16 programs offered at Memory Academy.",
  });
  const tracks = ["Memory & Mind", "Academic", "Special"] as const;
  return (
    <SiteLayout>
      <PageHeader
        eyebrow="Programs"
        title={<>Sixteen ways to train a <span className="text-saffron">stronger mind.</span></>}
        intro="Each program is designed for a specific age band and goal. Not sure where to start? Book a free counselling and we'll match your child."
      />
      <div className="mx-auto max-w-7xl px-5 py-16 md:px-8">
        {tracks.map((track) => {
          const list = programs.filter((p) => p.track === track);
          if (!list.length) return null;
          return (
            <div key={track} className="mb-16 last:mb-0">
              <div className="flex items-baseline justify-between">
                <h2 className="font-display text-2xl font-bold text-ink md:text-3xl">{track}</h2>
                <span className="text-xs text-muted-foreground">{list.length} programs</span>
              </div>
              <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {list.map((p) => (
                  <Link key={p.slug} to={`/courses/${p.slug}`} className="group flex flex-col rounded-2xl border border-border bg-card p-6 transition hover:border-ink/30">
                    <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-terracotta">{p.tag}</span>
                    <h3 className="mt-2 font-display text-lg font-bold text-ink">{p.title}</h3>
                    <p className="mt-2 text-sm text-muted-foreground">{p.blurb}</p>
                    <div className="mt-6 flex items-center justify-between border-t border-border pt-4 text-xs text-muted-foreground">
                      <span>{p.ages}</span>
                      <span className="inline-flex items-center gap-1 text-ink transition group-hover:text-terracotta">
                        Details <ArrowUpRight size={14} />
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </SiteLayout>
  );
}
