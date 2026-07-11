import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, Brain, Focus, Sparkles, Target, Zap } from "lucide-react";
import { SiteLayout } from "@/components/site/Layout";
import { useSeo } from "@/seo";
import heroStudent from "@/assets/hero-student.jpg";
import summerCamp from "@/assets/summer-camp.jpg";
import champion1 from "@/assets/champion-1.jpg";
import champion2 from "@/assets/champion-2.jpg";
import champion3 from "@/assets/champion-3.jpg";
import { champions, programs, stats, testimonials } from "@/lib/site-data";

const championImgs = { champion1, champion2, champion3 };

export default function Home() {
  useSeo({
    title: "Memory Academy — Unlock Your Child's Mind",
    description:
      "Memory Academy in Karimnagar trains memory, concentration, and focus through record-holder-led programs for children ages 5–15.",
    ogDescription:
      "The one-stop solution for every mind challenge — memory, concentration, exam phobia, focus.",
  });
  return (
    <SiteLayout>
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-saffron/20 blur-3xl" />
        <div className="pointer-events-none absolute right-0 top-0 h-72 w-72 rounded-full bg-terracotta/10 blur-3xl" />
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-14 md:grid-cols-[1.15fr_1fr] md:gap-8 md:px-8 md:py-24">
          <div className="min-w-0">
            <span className="inline-flex items-center gap-2 rounded-full border border-terracotta/30 bg-cream px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-terracotta">
              <Sparkles size={12} /> 4th Dimension of Education
            </span>
            <h1 className="mt-6 font-display text-5xl font-bold leading-[1.02] text-ink md:text-7xl">
              Unlock Your
              <br />
              Child&apos;s{" "}
              <span className="relative inline-block text-saffron">
                Mind.
                <svg aria-hidden className="absolute -bottom-2 left-0 h-3 w-full" viewBox="0 0 200 12" preserveAspectRatio="none">
                  <path d="M2 8 Q 60 2, 120 6 T 198 5" stroke="currentColor" strokeWidth="3" fill="none" strokeLinecap="round" />
                </svg>
              </span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
              The one-stop solution for every mind challenge — memory,
              concentration, exam phobia, focus. Programs led by national
              experts and Guinness record holders in the heart of Karimnagar.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link to="/contact" className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-semibold text-cream transition hover:bg-ink/90">
                Book free counselling <ArrowRight size={16} />
              </Link>
              <Link to="/courses" className="inline-flex items-center gap-2 rounded-full border border-ink/15 bg-cream px-5 py-3 text-sm font-semibold text-ink transition hover:bg-ivory">
                Explore 16 courses
              </Link>
            </div>

            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm text-muted-foreground">
              <span className="inline-flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-saffron" />
                Record-holder trainers
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-terracotta" />
                Morning &amp; evening batches
              </span>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -right-4 -top-4 h-24 w-24 rounded-full bg-saffron/40 blur-2xl" />
            <div className="relative overflow-hidden rounded-3xl border border-ivory bg-ivory shadow-warm">
              <img src={heroStudent} alt="A confident young learner from Memory Academy" width={1200} height={1400} className="h-full w-full object-cover" />
            </div>
            <div className="absolute -bottom-5 -left-5 max-w-[15rem] rounded-2xl border border-border bg-card p-4 shadow-soft">
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-saffron/20 text-saffron">
                  <Sparkles size={18} />
                </span>
                <div className="min-w-0">
                  <p className="font-display text-lg font-bold leading-none text-ink">40+</p>
                  <p className="mt-1 text-xs text-muted-foreground">Record Holders trained on campus</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-ink text-cream">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-y-6 px-5 py-10 md:grid-cols-4 md:px-8">
          {stats.map((s, i) => (
            <div key={s.label} className={`px-2 text-center ${i > 0 ? "md:border-l md:border-cream/10" : ""}`}>
              <p className="font-display text-3xl font-bold text-saffron md:text-4xl">{s.value}</p>
              <p className="mt-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-cream/70">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 md:px-8">
        <div className="max-w-2xl">
          <p className="eyebrow">Why Memory Academy</p>
          <h2 className="mt-3 font-display text-3xl font-bold text-ink md:text-5xl">
            One-stop solution for all mind challenges.
          </h2>
          <p className="mt-4 text-muted-foreground md:text-lg">
            We don&apos;t just teach subjects. We train the mind that learns
            every subject — faster, calmer, and for ever.
          </p>
        </div>
        <div className="mt-12 grid gap-4 md:grid-cols-4 md:grid-rows-2">
          <PillarTile className="md:col-span-2 md:row-span-2 bg-ink text-cream" icon={<Brain size={22} />} title="Memory" body="Photographic recall through the science of recollection — mnemonics, memory palaces, and the peg system practiced daily until it becomes muscle." long />
          <PillarTile className="md:col-span-2 bg-ivory" icon={<Focus size={22} />} title="Concentration" body="Calm attention that lasts through the toughest exam." />
          <PillarTile className="bg-card" icon={<Zap size={22} />} title="Mind Power" body="Both hemispheres firing — logic + creativity, speed." />
          <PillarTile className="bg-card" icon={<Target size={22} />} title="Focus" body="Fewer distractions, sharper goals, calmer child." />
        </div>
      </section>

      <section className="bg-ivory/60">
        <div className="mx-auto max-w-7xl px-5 py-20 md:px-8">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="eyebrow">Featured Programs</p>
              <h2 className="mt-3 font-display text-3xl font-bold text-ink md:text-5xl">Popular this season</h2>
            </div>
            <Link to="/courses" className="hidden items-center gap-1 text-sm font-semibold text-ink hover:text-terracotta md:inline-flex">
              All 16 courses <ArrowUpRight size={16} />
            </Link>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            <FeatureCard program={programs[0]} big />
            <div className="grid gap-5 md:col-span-2 md:grid-cols-2">
              {programs.slice(1, 5).map((p) => (
                <FeatureCard key={p.slug} program={p} />
              ))}
            </div>
          </div>

          <div className="mt-6 md:hidden">
            <Link to="/courses" className="inline-flex items-center gap-1 text-sm font-semibold text-ink">
              All 16 courses <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 md:px-8">
        <div className="grid gap-10 md:grid-cols-[1fr_1.15fr] md:items-center">
          <div>
            <p className="eyebrow">Our Champions</p>
            <h2 className="mt-3 font-display text-3xl font-bold text-ink md:text-5xl">
              Register your name in the <span className="text-saffron">Organisation of Records.</span>
            </h2>
            <p className="mt-5 max-w-md text-muted-foreground">
              Every year our students break records that make their parents cry
              with pride — Guinness, India Book of Records, Asia Book of
              Records, and the Mind Sports Council of India. Your child could
              be next.
            </p>
            <Link to="/champions" className="mt-7 inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-semibold text-cream hover:bg-ink/90">
              Meet the champions <ArrowRight size={16} />
            </Link>
          </div>
          <div className="grid grid-cols-3 gap-3">
            {champions.map((c) => (
              <figure key={c.name} className="group overflow-hidden rounded-2xl border border-border bg-card">
                <div className="aspect-square overflow-hidden">
                  <img src={championImgs[c.img]} alt={c.name} width={800} height={800} loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                </div>
                <figcaption className="p-3">
                  <p className="font-display text-sm font-bold text-ink">{c.name}</p>
                  <p className="text-[11px] text-muted-foreground">{c.age}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-ink text-cream">
          <div className="grid gap-0 md:grid-cols-[1.1fr_1fr] md:items-stretch">
            <div className="p-8 md:p-12">
              <span className="inline-flex items-center gap-2 rounded-full bg-saffron/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-saffron">
                <Sparkles size={12} /> Summer Camp — enrolling now
              </span>
              <h3 className="mt-5 font-display text-3xl font-bold leading-tight md:text-4xl">
                Utilise your summer.
                <br /> Transform yourself.
              </h3>
              <p className="mt-4 max-w-md text-cream/75">
                16 programs. Morning batch 8:00 AM · Evening batch 5:00 PM.
                Limited seats. Trainings by experts and record holders.
              </p>
              <Link to="/events" className="mt-7 inline-flex items-center gap-2 rounded-full bg-saffron px-5 py-3 text-sm font-semibold text-ink hover:bg-saffron/90">
                See event details <ArrowRight size={16} />
              </Link>
            </div>
            <div className="relative min-h-64">
              <img src={summerCamp} alt="Children practicing at Memory Academy summer camp" width={1400} height={1000} loading="lazy" className="h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/40 to-transparent md:block" />
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 md:px-8">
        <div className="text-center">
          <p className="eyebrow">From parents</p>
          <h2 className="mt-3 font-display text-3xl font-bold text-ink md:text-5xl">Words that keep us going.</h2>
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {testimonials.map((t) => (
            <blockquote key={t.name} className="flex h-full flex-col rounded-2xl border border-border bg-card p-6">
              <p className="font-display text-sm italic leading-relaxed text-ink/90">“{t.quote}”</p>
              <footer className="mt-6 border-t border-border pt-4">
                <p className="text-sm font-semibold text-ink">{t.name}</p>
                <p className="text-xs text-muted-foreground">{t.role}</p>
              </footer>
            </blockquote>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-20 md:px-8">
        <div className="rounded-3xl border border-border bg-card p-10 text-center md:p-16">
          <h3 className="font-display text-3xl font-bold text-ink md:text-4xl">Ready to raise a champion?</h3>
          <p className="mx-auto mt-3 max-w-xl text-muted-foreground">
            Book a free counselling session with our team. We&apos;ll help you
            pick the right program for your child&apos;s age, goals, and personality.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link to="/contact" className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-semibold text-cream hover:bg-ink/90">
              Book free counselling
            </Link>
            <a href="tel:+919059496080" className="inline-flex items-center gap-2 rounded-full border border-ink/15 bg-cream px-5 py-3 text-sm font-semibold text-ink hover:bg-ivory">
              Call +91 90594 96080
            </a>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}

function PillarTile({ icon, title, body, className = "", long = false }: { icon: React.ReactNode; title: string; body: string; className?: string; long?: boolean }) {
  return (
    <div className={`flex flex-col justify-between rounded-2xl border border-border p-6 ${className}`}>
      <span className={`grid h-11 w-11 place-items-center rounded-xl ${className.includes("bg-ink") ? "bg-saffron text-ink" : "bg-ink text-cream"}`}>
        {icon}
      </span>
      <div className="mt-8">
        <p className={`text-[11px] font-semibold uppercase tracking-[0.18em] ${className.includes("bg-ink") ? "text-saffron" : "text-terracotta"}`}>
          Pillar
        </p>
        <h3 className={`mt-2 font-display font-bold ${long ? "text-3xl md:text-4xl" : "text-xl"}`}>{title}</h3>
        <p className={`mt-2 text-sm ${className.includes("bg-ink") ? "text-cream/75" : "text-muted-foreground"}`}>{body}</p>
      </div>
    </div>
  );
}

function FeatureCard({ program, big = false }: { program: typeof programs[number]; big?: boolean }) {
  return (
    <Link to={`/courses/${program.slug}`} className={`group flex flex-col rounded-2xl border border-border bg-card p-6 transition hover:border-ink/30 ${big ? "md:row-span-2 md:p-8" : ""}`}>
      <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-terracotta">
        {program.track} · {program.tag}
      </span>
      <h3 className={`mt-3 font-display font-bold text-ink ${big ? "text-2xl md:text-3xl" : "text-lg"}`}>{program.title}</h3>
      <p className="mt-2 text-sm text-muted-foreground">{program.blurb}</p>
      <div className="mt-auto flex items-center justify-between pt-6 text-xs text-muted-foreground">
        <span>{program.ages}</span>
        <span className="inline-flex items-center gap-1 text-ink transition group-hover:text-terracotta">
          Learn more <ArrowUpRight size={14} />
        </span>
      </div>
    </Link>
  );
}
