import { Mail, MapPin, Phone } from "lucide-react";
import { useState } from "react";
import { PageHeader, SiteLayout } from "@/components/site/Layout";
import { useSeo } from "@/seo";
import { contact } from "@/lib/site-data";

export default function Contact() {
  useSeo({
    title: "Contact & Free Counselling — Memory Academy",
    description: "Book a free counselling session or visit our Karimnagar campus. Phone, email, and address for Memory Academy.",
    ogDescription: "Book a free counselling session at Memory Academy.",
  });
  const [sent, setSent] = useState(false);
  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = data.get("name");
    const child = data.get("child");
    const msg = data.get("message");
    const body = `Name: ${name}%0AChild age: ${child}%0A%0A${msg}`;
    window.location.href = `mailto:${contact.email}?subject=Counselling%20request&body=${body}`;
    setSent(true);
  };
  return (
    <SiteLayout>
      <PageHeader
        eyebrow="Contact"
        title={<>Book a <span className="text-saffron">free counselling.</span></>}
        intro="Tell us a little about your child and we'll get in touch within one working day. Prefer to talk now? Call us."
      />
      <section className="mx-auto grid max-w-7xl gap-10 px-5 py-16 md:grid-cols-[1.15fr_1fr] md:px-8">
        <form onSubmit={onSubmit} className="rounded-3xl border border-border bg-card p-6 md:p-8">
          <div className="grid gap-4 md:grid-cols-2">
            <label className="text-sm">
              <span className="block font-semibold text-ink">Parent name</span>
              <input required name="name" className="mt-1.5 w-full rounded-xl border border-border bg-cream px-3 py-2.5 text-sm outline-none focus:border-ink" />
            </label>
            <label className="text-sm">
              <span className="block font-semibold text-ink">Phone</span>
              <input required name="phone" type="tel" className="mt-1.5 w-full rounded-xl border border-border bg-cream px-3 py-2.5 text-sm outline-none focus:border-ink" />
            </label>
            <label className="text-sm">
              <span className="block font-semibold text-ink">Child&apos;s age</span>
              <input required name="child" className="mt-1.5 w-full rounded-xl border border-border bg-cream px-3 py-2.5 text-sm outline-none focus:border-ink" />
            </label>
            <label className="text-sm">
              <span className="block font-semibold text-ink">Interested program</span>
              <input name="program" placeholder="e.g. Alpha Memory Training" className="mt-1.5 w-full rounded-xl border border-border bg-cream px-3 py-2.5 text-sm outline-none focus:border-ink" />
            </label>
          </div>
          <label className="mt-4 block text-sm">
            <span className="block font-semibold text-ink">What would you like to know?</span>
            <textarea name="message" rows={4} className="mt-1.5 w-full rounded-xl border border-border bg-cream px-3 py-2.5 text-sm outline-none focus:border-ink" />
          </label>
          <button type="submit" className="mt-5 inline-flex items-center rounded-full bg-ink px-5 py-3 text-sm font-semibold text-cream hover:bg-ink/90">
            Send counselling request
          </button>
          {sent && <p className="mt-3 text-xs text-sage">Opening your email client…</p>}
        </form>

        <aside className="space-y-6">
          <div className="rounded-3xl border border-border bg-ivory p-6">
            <p className="eyebrow">Visit us</p>
            <p className="mt-3 flex gap-3 text-sm text-ink/85"><MapPin size={18} className="mt-0.5 shrink-0 text-terracotta" /> {contact.address}</p>
          </div>
          <div className="rounded-3xl border border-border bg-ivory p-6">
            <p className="eyebrow">Call us</p>
            {contact.phones.map((p) => (
              <a key={p} href={`tel:${p.replace(/\s/g, "")}`} className="mt-3 flex gap-3 text-sm text-ink/85 hover:text-ink">
                <Phone size={18} className="mt-0.5 shrink-0 text-terracotta" /> {p}
              </a>
            ))}
          </div>
          <div className="rounded-3xl border border-border bg-ivory p-6">
            <p className="eyebrow">Email</p>
            <a href={`mailto:${contact.email}`} className="mt-3 flex gap-3 text-sm text-ink/85 hover:text-ink">
              <Mail size={18} className="mt-0.5 shrink-0 text-terracotta" /> {contact.email}
            </a>
          </div>
        </aside>
      </section>
    </SiteLayout>
  );
}
