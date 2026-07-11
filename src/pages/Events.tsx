import { Link } from "react-router-dom";
import { CalendarDays, Clock, MapPin } from "lucide-react";
import { PageHeader, SiteLayout } from "@/components/site/Layout";
import { useSeo } from "@/seo";
import summerCamp from "@/assets/summer-camp.jpg";

const events = [
  { tag: "Flagship", title: "Summer Camp — Transform Yourself", date: "Apr 15 – Jun 10", time: "Morning 8:00 AM / Evening 5:00 PM", where: "Memory Academy, Karimnagar", body: "16 skill programs. Limited seats. Trainings by experts and record holders." },
  { tag: "Workshop", title: "Memory Palace Weekend Bootcamp", date: "Every 2nd Saturday", time: "9:00 AM – 1:00 PM", where: "Karimnagar campus", body: "A crash intro to the method our record holders use daily." },
  { tag: "Attempt day", title: "Rubik's Cube Speed Solve", date: "First Sunday, quarterly", time: "11:00 AM", where: "Karimnagar campus", body: "Open floor for our students to attempt personal bests and record submissions." },
  { tag: "Parents", title: "Learning Science Talk for Parents", date: "Monthly", time: "6:30 PM", where: "Online + On campus", body: "How memory, focus, and sleep interact. Free to attend." },
];

export default function Events() {
  useSeo({
    title: "Events & Summer Camp — Memory Academy",
    description: "Summer camp, weekend workshops, and record-attempt events at Memory Academy in Karimnagar.",
    ogDescription: "Summer camp and workshops.",
    ogImage: summerCamp,
  });
  return (
    <SiteLayout>
      <PageHeader
        eyebrow="What's on"
        title={<>Camps, workshops, and <span className="text-saffron">record days.</span></>}
        intro="A calendar of hands-on experiences for children and parents. Seats are limited — please register in advance."
      />
      <section className="mx-auto max-w-7xl px-5 py-16 md:px-8">
        <div className="grid gap-6 md:grid-cols-2">
          {events.map((e) => (
            <article key={e.title} className="flex flex-col rounded-3xl border border-border bg-card p-6 md:p-8">
              <span className="w-fit rounded-full bg-saffron/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-terracotta">{e.tag}</span>
              <h3 className="mt-4 font-display text-2xl font-bold text-ink">{e.title}</h3>
              <p className="mt-3 text-muted-foreground">{e.body}</p>
              <ul className="mt-5 space-y-2 text-sm text-ink/80">
                <li className="flex items-center gap-2"><CalendarDays size={16} className="text-terracotta" /> {e.date}</li>
                <li className="flex items-center gap-2"><Clock size={16} className="text-terracotta" /> {e.time}</li>
                <li className="flex items-center gap-2"><MapPin size={16} className="text-terracotta" /> {e.where}</li>
              </ul>
              <Link to="/contact" className="mt-6 inline-flex w-fit items-center rounded-full bg-ink px-4 py-2 text-sm font-semibold text-cream hover:bg-ink/90">
                Register interest
              </Link>
            </article>
          ))}
        </div>
      </section>
    </SiteLayout>
  );
}
