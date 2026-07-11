import { Link } from "react-router-dom";
import { PageHeader, SiteLayout } from "@/components/site/Layout";
import { useSeo } from "@/seo";
import { stats } from "@/lib/site-data";

export default function About() {
  useSeo({
    title: "About — Memory Academy",
    description:
      "Memory Academy is a Karimnagar-based learning studio training memory, concentration, and mind power through record-holder-led programs since 2009.",
    ogDescription: "The story, mission, and methodology behind Memory Academy.",
  });
  return (
    <SiteLayout>
      <PageHeader
        eyebrow="About Memory Academy"
        title={<>We don&apos;t teach subjects. We train the <span className="text-saffron">mind that learns them.</span></>}
        intro="Founded in Karimnagar, Memory Academy is the flagship of C.L.A.C.S — Change Learning Academy. Over 15 years we've trained more than 12,000 children in memory, focus, and mind-power skills that outlast school."
      />
      <section className="mx-auto grid max-w-7xl gap-12 px-5 py-20 md:grid-cols-2 md:px-8">
        <div>
          <p className="eyebrow">Our story</p>
          <h2 className="mt-3 font-display text-3xl font-bold text-ink md:text-4xl">
            Built by educators who kept meeting bright kids failing at exams.
          </h2>
          <p className="mt-5 text-muted-foreground">
            The gap was never intelligence — it was method. Our founders trained with international memory athletes and Vedic maths masters, then translated the science into a curriculum a 6-year-old can follow.
          </p>
          <p className="mt-4 text-muted-foreground">
            Today Memory Academy runs 16 skill programs, mentors more than 40 national and international record holders, and remains proudly rooted in Karimnagar.
          </p>
        </div>
        <div>
          <p className="eyebrow">What we believe</p>
          <ul className="mt-4 space-y-4">
            {[
              ["Method over memorisation", "Every child can be trained to recall — the trick is a system, not repetition."],
              ["Calm before content", "Focus and breath come before any subject. A quiet mind learns twice as fast."],
              ["Records are a byproduct", "We chase mastery. Records follow because mastery is measurable."],
            ].map(([t, d]) => (
              <li key={t} className="rounded-2xl border border-border bg-card p-5">
                <p className="font-display text-lg font-bold text-ink">{t}</p>
                <p className="mt-1 text-sm text-muted-foreground">{d}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-ink text-cream">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-y-6 px-5 py-12 md:grid-cols-4 md:px-8">
          {stats.map((s, i) => (
            <div key={s.label} className={`text-center ${i > 0 ? "md:border-l md:border-cream/10" : ""}`}>
              <p className="font-display text-3xl font-bold text-saffron md:text-4xl">{s.value}</p>
              <p className="mt-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-cream/70">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-5 py-20 text-center md:px-8">
        <h2 className="font-display text-3xl font-bold text-ink md:text-4xl">Come visit the campus.</h2>
        <p className="mt-3 text-muted-foreground">
          The best way to feel what we do is to sit in a session. Book a free counselling and we&apos;ll host you.
        </p>
        <Link to="/contact" className="mt-6 inline-flex rounded-full bg-ink px-5 py-3 text-sm font-semibold text-cream hover:bg-ink/90">
          Book free counselling
        </Link>
      </section>
    </SiteLayout>
  );
}
