import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Check } from "lucide-react";
import { PageHeader, SiteLayout } from "@/components/site/Layout";
import { useSeo } from "@/seo";
import { programs } from "@/lib/site-data";

export default function CourseDetail() {
  const { slug } = useParams<{ slug: string }>();
  const program = programs.find((p) => p.slug === slug);

  useSeo(
    program
      ? {
          title: `${program.title} — Memory Academy`,
          description: program.blurb,
        }
      : { title: "Course not found — Memory Academy", noindex: true },
  );

  if (!program) {
    return (
      <SiteLayout>
        <PageHeader eyebrow="Not found" title="This course doesn't exist." />
        <div className="mx-auto max-w-7xl px-5 py-10 md:px-8">
          <Link to="/courses" className="text-sm font-semibold text-ink">← Back to all courses</Link>
        </div>
      </SiteLayout>
    );
  }

  return (
    <SiteLayout>
      <PageHeader eyebrow={`${program.track} · ${program.tag}`} title={program.title} intro={program.blurb} />
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 md:grid-cols-[1.6fr_1fr] md:px-8">
        <div>
          <Link to="/courses" className="inline-flex items-center gap-1 text-sm font-semibold text-ink hover:text-terracotta">
            <ArrowLeft size={14} /> All courses
          </Link>
          <h2 className="mt-8 font-display text-2xl font-bold text-ink">What your child walks away with</h2>
          <ul className="mt-4 space-y-3">
            {program.outcomes.map((o) => (
              <li key={o} className="flex gap-3 rounded-2xl border border-border bg-card p-4">
                <Check size={18} className="mt-0.5 shrink-0 text-sage" />
                <span className="text-sm text-ink/90">{o}</span>
              </li>
            ))}
          </ul>

          <h2 className="mt-10 font-display text-2xl font-bold text-ink">Schedule</h2>
          <p className="mt-2 text-muted-foreground">{program.schedule}</p>
          <p className="mt-2 text-muted-foreground">Recommended for {program.ages}.</p>
        </div>

        <aside className="h-fit rounded-3xl border border-border bg-ivory p-6 md:sticky md:top-24">
          <p className="eyebrow">Enrol</p>
          <h3 className="mt-2 font-display text-2xl font-bold text-ink">Start with a free counselling</h3>
          <p className="mt-2 text-sm text-muted-foreground">Meet the trainer, see the classroom, ask anything.</p>
          <Link to="/contact" className="mt-5 inline-flex w-full items-center justify-center rounded-full bg-ink px-5 py-3 text-sm font-semibold text-cream hover:bg-ink/90">
            Book free counselling
          </Link>
          <a href="tel:+919059496080" className="mt-2 inline-flex w-full items-center justify-center rounded-full border border-ink/15 bg-cream px-5 py-3 text-sm font-semibold text-ink hover:bg-card">
            Call +91 90594 96080
          </a>
        </aside>
      </div>
    </SiteLayout>
  );
}
